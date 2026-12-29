/* صعود — الفلوس: أثمنة مغربية + خطة على قد الميزانية
   الأثمنة بالدرهم لكل كيلو من الماكلة كيف ما هي فالجدول (مطبوخة إلا كانت مطبوخة).
   VERIFIED = ثمنا تحققنا منه من مصدر مغربي (تحت كل واحد المصدر).
   الباقي تقدير ديالنا، و مكتوب بالصراحة فالتطبيق. المستعمل يقدر يبدل الأثمنة من الإعدادات. */

import { FOODS, macrosOf } from './foods.js';
import { MARKET_BY_ID, marketPerKg } from './market.js';

export const PRICE_NOTE = {
  sardine: '18 د/كغ (هبة بريس، سوق الدار البيضاء، مارس 2025)',
  egg: '1.50 د/حبة (نفس المصدر)',
  potato: '5 د/كغ (نفس المصدر)',
  onion: '6 د/كغ (نفس المصدر)',
  tomato: '10 د/كغ (نفس المصدر)',
  chicken: 'صدر دجاج ~45 د/كغ تقدير (الدجاج كامل 24-25 د/كغ، العلم، شتنبر 2025)',
};

/* درهم لكل كيلوغرام */
export const PRICE = {
  egg: 30, egg_fried: 30,
  chicken: 45, chicken_thigh: 30, sardine: 18, tuna_w: 62, tuna_o: 70,
  beef: 85, kefta: 85, hake: 45, whey: 400,
  beans: 12, lentils: 12, chickpeas: 14, fava: 10, couscous: 12, rice: 6,
  bread: 15, baguette: 25, msemen: 28, baghrir: 21, harcha: 28,
  potato: 5, oats: 20,
  tomato: 10, onion: 6, pepper: 12, carrot: 6, zucchini: 7, salad: 8,
  milk: 10, yogurt: 28, greek: 47, cheese: 88,
  almonds: 120, olive_oil: 90, butter: 80, honey: 100, sugar: 8,
  banana: 12, orange: 8, dates: 60,
  tea: 3, water: 0,
  harira: 14, tagine_ch: 45, tagine_bf: 70, shakshuka: 25, couscous_d: 18,
};

export const VERIFIED = new Set(['sardine', 'egg', 'potato', 'onion', 'tomato']);

let OVERRIDES = {};
let PANTRY = {};
export function setPriceOverrides(o) { OVERRIDES = o || {}; }
export function setPantry(o) { PANTRY = o || {}; }
export const isOwned = id => !!PANTRY[id];
export const ownedCount = () => Object.keys(PANTRY).filter(k => PANTRY[k]).length;

export function priceOf(id) {
  if (PANTRY[id]) return 0;
  const ov = OVERRIDES[id];
  if (ov != null && +ov > 0) {
    const m = MARKET_BY_ID[id];
    if (m && m.g) return +ov / (m.g / 1000);
    return +ov;
  }
  const mk = marketPerKg(id);
  if (mk) return mk;
  return PRICE[id] == null ? 15 : PRICE[id];
}
export const costOf = items => items.reduce((s, [id, g]) => s + (g / 1000) * priceOf(id), 0);

/* ---------- بدائل رخيصة: نفس البروتين تقريباً، ثمن أقل ---------- */
const CHEAP_SWAP = {
  chicken: [['sardine', 127]],        // 31غ بروتين
  chicken_thigh: [['sardine', 106]],
  beef: [['chicken_thigh', 154]],
  kefta: [['chicken_thigh', 154]],
  hake: [['sardine', 93]],
  tuna_w: [['sardine', 104]],
  tuna_o: [['sardine', 122]],
  greek: [['egg', 123]],              // 15.5غ بروتين
  whey: [['egg', 178]],
  almonds: [['egg', 60]],             // دهون و بروتين رخيص
  dates: [['banana', 60]],
  tagine_ch: [['chicken', 220]],
  tagine_bf: [['chicken_thigh', 220]],
  kefta_: [],
};

/* ---------- خطة غنية: بروتين أحسن و فواكه زيادة ---------- */
const RICH_SWAP = {
  chicken: [['beef', 70], ['chicken', 40]],
  hake: [['sardine', 130]],
  egg: [['egg', 50], ['greek', 60]],
};

const carbIds = new Set(['rice', 'potato', 'bread', 'couscous', 'oats', 'baguette', 'msemen', 'harcha', 'baghrir', 'pasta']);

function mergeItems(items) {
  const m = new Map();
  for (const [id, g] of items) m.set(id, (m.get(id) || 0) + g);
  return [...m].map(([id, g]) => [id, Math.max(5, Math.round(g / 5) * 5)]);
}

function swapItems(items, table) {
  const out = [];
  for (const [id, g] of items) {
    const rep = table[id];
    if (rep && rep.length) out.push(...rep.map(([nid, ng]) => [nid, ng]));
    else out.push([id, g]);
  }
  return mergeItems(out);
}

function totals(items) {
  const m = macrosOf(items);
  return { kcal: Math.round(m.kcal), p: Math.round(m.p) };
}

/* كيوازن الكاربوهيدرات باش السعرات يرجعو للهدف */
function balance(meals, targetKcal) {
  let cur = meals;
  for (let i = 0; i < 3; i++) {
    const kcal = totals(cur.flatMap(m => m.items)).kcal;
    if (!kcal) break;
    const k = targetKcal / kcal;
    if (Math.abs(1 - k) < 0.04) break;
    const kk = Math.max(0.45, Math.min(1.7, k));
    cur = cur.map(m => ({
      ...m,
      items: m.items.map(([id, g]) => [id, carbIds.has(id) ? Math.max(20, Math.round((g * kk) / 5) * 5) : g]),
    }));
  }
  return cur;
}

const ROLE = {
  protein: ['chicken', 'chicken_thigh', 'chicken_whole', 'turkey', 'beef', 'kefta', 'liver', 'sardine', 'mackerel', 'hake', 'plaice', 'tuna_w', 'tuna_o', 'sardine_can', 'egg', 'lentils', 'chickpeas', 'beans', 'fava', 'greek', 'whey'],
  carb: ['rice', 'pasta', 'couscous', 'oats', 'potato', 'sweet_potato', 'bread', 'baguette', 'flour', 'semolina', 'chickpeas_can', 'beans_can'],
  veg: ['tomato', 'onion', 'carrot', 'zucchini', 'pepper', 'eggplant', 'pumpkin', 'green_beans', 'salad', 'turnip', 'tomato_paste'],
  fat: ['olive_oil', 'sunflower_oil', 'butter', 'almonds', 'peanuts', 'walnuts', 'avocado', 'honey'],
};
const roleOf = id => Object.keys(ROLE).find(r => ROLE[r].includes(id));

/* كيبدل المكونات اللي عندو فدار بلاصة اللي ما عندوش (بلا ما يخرب تناسق الوجبة) */
function preferOwned(meals) {
  const owned = Object.keys(PANTRY).filter(k => PANTRY[k]);
  if (!owned.length) return meals;
  return meals.map(m => {
    const used = new Set(m.items.map(([id]) => id));
    const items = m.items.map(([id, g]) => {
      if (PANTRY[id]) return [id, g];
      const role = roleOf(id);
      if (!role) return [id, g];
      const src = FOODS[id];
      if (!src) return [id, g];
      const cand = ROLE[role].filter(c => PANTRY[c] && FOODS[c] && !used.has(c));
      if (!cand.length) return [id, g];
      let best = null, bestScore = Infinity;
      for (const c of cand) {
        const f = FOODS[c];
        const score = Math.abs((f.p + 0.1) / (src.p + 0.1) - 1) + Math.abs((f.kcal + 1) / (src.kcal + 1) - 1);
        if (score < bestScore) { bestScore = score; best = c; }
      }
      if (!best || bestScore > 0.9) return [id, g];
      const f = FOODS[best];
      const ratio = role === 'protein' ? (src.p || 1) / (f.p || 1) : (src.kcal || 1) / (f.kcal || 1);
      const ng = Math.max(10, Math.round((g * ratio) / 5) * 5);
      used.add(best);
      return [best, ng];
    });
    return { ...m, items: mergeItems(items) };
  });
}

/* كيمنع تكرار نفس البروتين فجوج وجبات (سردين فالفطور و العشا...) */
function rotateProteins(meals) {
  const seen = new Set();
  const alt = [['egg', 2.46], ['lentils', 2.78], ['milk', 3.0], ['chicken_thigh', 0.87]];
  return meals.map(m => ({
    ...m,
    items: m.items.map(([id, g]) => {
      const isProt = ['sardine', 'chicken', 'chicken_thigh', 'beef', 'hake', 'egg', 'lentils', 'mackerel', 'turkey', 'tuna_w'].includes(id);
      if (!isProt) return [id, g];
      if (!seen.has(id)) { seen.add(id); return [id, g]; }
      const next = alt.find(([a]) => !seen.has(a));
      if (!next) return [id, g];
      seen.add(next[0]);
      return [next[0], Math.round((g * next[1]) / 5) * 5];
    }),
  }));
}

/* أرخص خطة ممكنة (تقريب): أرخص بروتين + أرخص كارب */
export function floorCost(goals) {
  const protIds = ['sardine', 'lentils', 'chicken_thigh', 'egg', 'milk', 'tuna_w', 'hake', 'chicken', 'mackerel', 'turkey', 'beef'];
  const carbIds2 = ['pasta', 'rice', 'bread', 'potato', 'oats', 'couscous'];
  const bestP = protIds
    .filter(id => FOODS[id])
    .map(id => ({ id, perG: priceOf(id) / (FOODS[id].p * 10) }))
    .sort((a, b) => a.perG - b.perG)[0];
  const bestC = carbIds2
    .filter(id => FOODS[id])
    .map(id => ({ id, perKcal: priceOf(id) / (FOODS[id].kcal * 10) }))
    .sort((a, b) => a.perKcal - b.perKcal)[0];
  const pNeed = goals.p, kNeed = goals.kcal;
  const pCost = pNeed * bestP.perG;
  const pKcal = pNeed * 4;
  const cCost = Math.max(0, kNeed - pKcal) * bestC.perKcal;
  return { total: pCost + cCost + 6, prot: bestP.id, carb: bestC.id };
}

/**
 * planFor(budgetDay, basePlan, targetKcal)
 * كيرجع خطة كتناسب الميزانية اليومية.
 * tier: 'rich' | 'base' | 'cheap' | 'scaled'
 */
export function planFor(budgetDay, basePlan, targetKcal = 2400) {
  const base = basePlan.map(m => ({ slot: m.slot, ic: m.ic, time: m.time, items: m.items.map(x => [...x]) }));
  const baseCost = costOf(base.flatMap(m => m.items));
  const budget = Number(budgetDay) > 0 ? Number(budgetDay) : baseCost;

  let tier = 'base';
  let meals = base;

  if (budget >= baseCost * 1.25) {
    tier = 'rich';
    meals = base.map(m => ({ ...m, items: swapItems(m.items, RICH_SWAP) }));
  } else if (budget < baseCost) {
    tier = 'cheap';
    meals = base.map(m => ({ ...m, items: swapItems(m.items, CHEAP_SWAP) }));
    meals = rotateProteins(meals);
  }

  meals = preferOwned(meals);
  meals = balance(meals, targetKcal);

  let cost = costOf(meals.flatMap(m => m.items));
  let scaled = false;

  // مازال غالي؟ نقص الكمية بشوية (ماشي أقل من 75%)
  if (cost > budget * 1.02) {
    const k = Math.max(0.75, budget / cost);
    meals = meals.map(m => ({
      ...m,
      items: m.items.map(([id, g]) => [id, Math.max(15, Math.round((g * k) / 5) * 5)]),
    }));
    cost = costOf(meals.flatMap(m => m.items));
    scaled = true;
    tier = 'scaled';
  }

  const t = totals(meals.flatMap(m => m.items));
  return {
    meals: meals.map(m => ({ ...m, cost: costOf(m.items) })),
    cost, kcal: t.kcal, p: t.p, tier, scaled,
    baseCost, budget,
    over: Math.max(0, cost - budget),
  };
}

export const TIER_LABEL = {
  rich: 'خطة غنية',
  base: 'خطة عادية',
  cheap: 'خطة مقتصدة',
  scaled: 'كمية متناقصة',
};

export const fmtMAD = n => {
  const v = Math.round(n * 10) / 10;
  const s = Number.isInteger(v) ? String(v) : v.toFixed(1);
  const [i, d] = s.split('.');
  const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (d ? ii + '.' + d : ii) + ' د';
};

/* ---------- المحرك: كيبني الخطة من القاعدة كاملة على قد الميزانية ---------- */
const POOL = {
  cheapP: ['lentils', 'beans', 'chickpeas', 'egg', 'milk', 'sardine', 'liver', 'plaice', 'fava'],
  midP: ['chicken_thigh', 'tuna_w', 'hake', 'mackerel', 'sardine', 'egg', 'greek'],
  topP: ['chicken', 'turkey', 'beef', 'lamb', 'hake', 'mackerel'],
  carb: ['rice', 'pasta', 'bread', 'potato', 'oats', 'couscous', 'sweet_potato', 'baguette'],
  veg: ['carrot', 'tomato', 'onion', 'zucchini', 'pumpkin', 'green_beans', 'salad'],
  fat: ['sunflower_oil', 'olive_oil', 'peanuts', 'almonds', 'walnuts', 'avocado'],
  fruit: ['banana', 'orange', 'apple', 'grapes', 'melon', 'dates'],
};

const perP = id => (FOODS[id] && FOODS[id].p > 0 ? priceOf(id) / (FOODS[id].p * 10) : Infinity);
const perKcal = id => (FOODS[id] && FOODS[id].kcal > 0 ? priceOf(id) / (FOODS[id].kcal * 10) : Infinity);
const cheapest = (pool, fn) => pool.filter(id => FOODS[id]).sort((a, b) => fn(a) - fn(b))[0];

function buildAtLevel(basePlan, goals, level) {
  const pPool = (level === 0 ? POOL.cheapP : level === 1 ? POOL.midP : POOL.topP).filter(id => FOODS[id]);
  const rich = level >= 2;
  const pSorted = pPool.slice().sort((a, b) => perP(a) - perP(b));
  const cSorted = POOL.carb.filter(id => FOODS[id]).slice().sort((a, b) => perKcal(a) - perKcal(b));
  const vSorted = POOL.veg.filter(id => FOODS[id]).slice().sort((a, b) => perKcal(a) - perKcal(b));
  const fSorted = POOL.fat.filter(id => FOODS[id]).slice().sort((a, b) => perKcal(a) - perKcal(b));
  if (!pSorted.length || !cSorted.length) return null;

  const shares = [0.25, 0.38, 0.15, 0.22];
  const protIdx = [0, 1 % pSorted.length, 2 % pSorted.length, 0];
  const carbIdx = [0, 1 % cSorted.length, 0, 1 % cSorted.length];
  const vegIdx = [0, 1 % vSorted.length, 2 % vSorted.length, 3 % vSorted.length];

  const meals = basePlan.map((m, i) => {
    const prot = pSorted[protIdx[i]];
    const carb = cSorted[carbIdx[i]];
    const veg = vSorted[vegIdx[i]];
    const fat = fSorted[0];
    const mP = goals.p * shares[i] * 0.85;
    const mK = goals.kcal * shares[i];
    const items = [];
    items.push([prot, Math.max(20, Math.round((mP / FOODS[prot].p) * 100 / 5) * 5)]);
    items.push([veg, 100]);
    items.push([fat, 8]);
    const used = macrosOf(items).kcal;
    const rest = Math.max(60, mK - used);
    items.push([carb, Math.max(20, Math.round((rest / FOODS[carb].kcal) * 100 / 5) * 5)]);
    if (rich && i === 0) items.push([POOL.fruit[0], 120]);
    if (rich && i === 2) items.push(['greek', 150]);
    if (level >= 3 && i === 2) { items.push(['whey', 30]); items.push(['almonds', 20]); }
    if (level >= 3 && i === 1) items.push([POOL.fruit[1] || 'orange', 130]);
    return { slot: m.slot, ic: m.ic, time: m.time, items: mergeItems(items) };
  });
  return meals;
}

function trimProtein(meals, targetP) {
  const tot = totals(meals.flatMap(m => m.items));
  if (!tot.p || tot.p <= targetP * 1.08) return meals;
  const k = (targetP * 1.03) / tot.p;
  return meals.map(m => ({
    ...m,
    items: m.items.map(([id, g]) => [id, ROLE.protein.includes(id) ? Math.max(15, Math.round((g * k) / 5) * 5) : g]),
  }));
}

export function autoPlan(basePlan, goals, budgetDay) {
  const budget = Number(budgetDay) > 0 ? Number(budgetDay) : 1e9;
  let chosen = null, level = 0;
  for (const lv of [3, 2, 1, 0]) {
    const meals = buildAtLevel(basePlan, goals, lv);
    if (!meals) continue;
    const cost = costOf(meals.flatMap(m => m.items));
    if (cost <= budget) { chosen = { meals, cost, level: lv }; break; }
    if (lv === 0) chosen = { meals, cost, level: 0 };
  }
  if (!chosen) return null;
  let meals = trimProtein(chosen.meals, goals.p);
  meals = balance(meals, goals.kcal);
  meals = trimProtein(meals, goals.p);
  let cost = costOf(meals.flatMap(m => m.items));
  let scaled = false;
  if (cost > budget * 1.02) {
    const k = Math.max(0.7, budget / cost);
    meals = meals.map(m => ({ ...m, items: m.items.map(([id, g]) => [id, Math.max(15, Math.round((g * k) / 5) * 5)]) }));
    cost = costOf(meals.flatMap(m => m.items));
    scaled = true;
  }
  const t = totals(meals.flatMap(m => m.items));
  const tierName = scaled ? 'scaled' : chosen.level >= 2 ? 'rich' : chosen.level === 1 ? 'base' : 'cheap';
  return {
    meals: meals.map(m => ({ ...m, cost: costOf(m.items) })),
    cost, kcal: t.kcal, p: t.p, tier: tierName, scaled,
    baseCost: cost, budget, over: Math.max(0, cost - budget),
  };
}
