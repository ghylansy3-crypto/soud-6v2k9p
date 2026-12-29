/* صعود — قاعدة الماكلة
   كل القيم لكل 100 غ (ولا 100 مل للسوائل).
   src: كود المصدر، USDA = USDA FoodData Central، MF = MyFoodData، VC = Voedingscentrum (هولندا)،
   CALC = محسوب من مكونات الطبق، EST = تقدير ديالنا (مكتوب بالصراحة).
   كل طبق مركّب (حريرة، طاجين...) كيتحسب من مكوناتو إلا كان CALC. */

export const SRC = {
  USDA: { n: 'USDA FoodData Central', url: 'https://fdc.nal.usda.gov/' },
  MF:   { n: 'MyFoodData', url: 'https://www.myfooddata.com/' },
  VC:   { n: 'Voedingscentrum (هولندا)', url: 'https://www.voedingscentrum.nl/' },
  CALC: { n: 'محسوب من مكونات الطبق', url: '' },
  EST:  { n: 'تقدير بلا مصدر رسمي', url: '' },
};

export const FOODS = {
  egg:        { n:'بيض مسلوق', en:'Boiled egg', cat:'protein', kcal:155, p:12.6, c:1.1, f:10.6, piece:50, pieceN:'حبة', src:'USDA' },
  egg_fried:  { n:'بيض مقلي', en:'Fried egg', cat:'protein', kcal:196, p:13.6, c:0.8, f:14.8, piece:46, pieceN:'حبة', src:'USDA' },
  chicken:    { n:'صدر دجاج مطبوخ', en:'Chicken breast', cat:'protein', kcal:165, p:31, c:0, f:3.6, src:'USDA' },
  chicken_thigh:{ n:'فخد دجاج مطبوخ', en:'Chicken thigh', cat:'protein', kcal:209, p:26, c:0, f:10.9, src:'USDA' },
  sardine:    { n:'سردين طري', en:'Sardines', cat:'protein', kcal:208, p:24.6, c:0, f:11.5, src:'USDA' },
  tuna_w:     { n:'تونة فالما', en:'Tuna in water', cat:'protein', kcal:116, p:25.5, c:0, f:0.8, src:'USDA' },
  tuna_o:     { n:'تونة فالزيت (مصفاة)', en:'Tuna in oil', cat:'protein', kcal:198, p:29, c:0, f:8.2, src:'USDA' },
  beef:       { n:'لحم مفروم مطبوخ', en:'Ground beef', cat:'protein', kcal:250, p:25.9, c:0, f:16.5, src:'USDA' },
  kefta:      { n:'كفتة مطبوخة', en:'Kefta', cat:'protein', kcal:254, p:25.9, c:2, f:16.5, src:'حساب' },
  hake:       { n:'حوت أبيض (مرلان)', en:'Hake', cat:'protein', kcal:90, p:17.5, c:0, f:1.2, src:'USDA' },
  whey:       { n:'بروتين باودر', en:'Whey protein', cat:'protein', kcal:380, p:75, c:8, f:5, piece:30, pieceN:'سكوب', src:'تقدير' },

  beans:      { n:'لوبيا مطبوخة', en:'White beans', cat:'carb', kcal:139, p:9.7, c:25, f:0.5, src:'USDA' },
  lentils:    { n:'عدس مطبوخ', en:'Lentils', cat:'carb', kcal:116, p:9, c:20, f:0.4, src:'USDA' },
  chickpeas:  { n:'حمص مطبوخ', en:'Chickpeas', cat:'carb', kcal:164, p:8.9, c:27, f:2.6, src:'USDA' },
  fava:       { n:'فول مدمس', en:'Fava beans', cat:'dish', kcal:110, p:7.6, c:19, f:0.4, src:'USDA' },
  couscous:   { n:'كسكس مطبوخ', en:'Couscous', cat:'carb', kcal:112, p:3.8, c:23, f:0.2, src:'USDA' },
  rice:       { n:'أرز مطبوخ', en:'Rice', cat:'carb', kcal:130, p:2.7, c:28, f:0.3, src:'USDA' },
  bread:      { n:'خبز مغربي', en:'Khobz', cat:'carb', kcal:275, p:9.1, c:55.7, f:1.2, piece:80, pieceN:'رغيف صغير', src:'USDA' },
  baguette:   { n:'خبز فرنسي', en:'Baguette', cat:'carb', kcal:274, p:8.9, c:55, f:1.5, piece:60, pieceN:'نص', src:'USDA' },
  msemen:     { n:'مسمن', en:'Msemen', cat:'carb', kcal:330, p:8, c:45, f:12, piece:70, pieceN:'حبة', src:'MyFoodData' },
  baghrir:    { n:'بغرير', en:'Baghrir', cat:'carb', kcal:200, p:6, c:38, f:3, piece:60, pieceN:'حبة', src:'تقدير' },
  harcha:     { n:'حرشة', en:'Harcha', cat:'carb', kcal:350, p:7, c:45, f:15, piece:70, pieceN:'حبة', src:'تقدير' },
  potato:     { n:'بطاطا مسلوقة', en:'Potato', cat:'carb', kcal:87, p:2, c:20, f:0.1, src:'USDA' },
  oats:       { n:'شوفان', en:'Oats', cat:'carb', kcal:389, p:16.9, c:66, f:6.9, src:'USDA' },

  tomato:     { n:'طماطم', en:'Tomato', cat:'veg', kcal:18, p:0.9, c:3.9, f:0.2, piece:120, pieceN:'حبة', src:'USDA' },
  onion:      { n:'بصلة', en:'Onion', cat:'veg', kcal:40, p:1.1, c:9.3, f:0.1, piece:110, pieceN:'حبة', src:'USDA' },
  pepper:     { n:'فلفل', en:'Pepper', cat:'veg', kcal:26, p:1, c:6, f:0.3, src:'USDA' },
  carrot:     { n:'جزر', en:'Carrot', cat:'veg', kcal:41, p:0.9, c:10, f:0.2, src:'USDA' },
  zucchini:   { n:'كوسة', en:'Zucchini', cat:'veg', kcal:17, p:1.2, c:3.1, f:0.3, src:'USDA' },
  salad:      { n:'سلطة خضر', en:'Salad', cat:'veg', kcal:25, p:1.2, c:4, f:0.2, src:'تقدير' },

  milk:       { n:'حليب نص دسم', en:'Milk', cat:'dairy', kcal:46, p:3.4, c:4.8, f:1.5, src:'USDA' },
  yogurt:     { n:'زبادي', en:'Yogurt', cat:'dairy', kcal:61, p:3.5, c:4.7, f:3.3, piece:125, pieceN:'علبة', src:'USDA' },
  greek:      { n:'زبادي يوناني 0%', en:'Greek yogurt', cat:'dairy', kcal:59, p:10.3, c:3.6, f:0.4, piece:170, pieceN:'علبة', src:'USDA' },
  cheese:     { n:'جبن مثلث', en:'Spreadable cheese', cat:'dairy', kcal:245, p:7.5, c:6, f:21, piece:17, pieceN:'مثلث', src:'تقدير' },

  almonds:    { n:'لوز', en:'Almonds', cat:'fat', kcal:579, p:21.2, c:21.6, f:49.9, src:'USDA' },
  olive_oil:  { n:'زيت الزيتون', en:'Olive oil', cat:'fat', kcal:884, p:0, c:0, f:100, piece:13.5, pieceN:'معلقة كبيرة', src:'USDA' },
  butter:     { n:'زبدة', en:'Butter', cat:'fat', kcal:717, p:0.9, c:0.1, f:81, piece:10, pieceN:'معلقة صغيرة', src:'USDA' },
  honey:      { n:'عسل', en:'Honey', cat:'fat', kcal:304, p:0.3, c:82, f:0, piece:21, pieceN:'معلقة كبيرة', src:'USDA' },
  sugar:      { n:'سكر', en:'Sugar', cat:'sweet', kcal:387, p:0, c:100, f:0, piece:4, pieceN:'معلقة صغيرة', src:'USDA' },

  banana:     { n:'موز', en:'Banana', cat:'fruit', kcal:89, p:1.1, c:22.8, f:0.3, piece:118, pieceN:'حبة', src:'USDA' },
  orange:     { n:'برتقال', en:'Orange', cat:'fruit', kcal:47, p:0.9, c:11.8, f:0.1, piece:130, pieceN:'حبة', src:'USDA' },
  dates:      { n:'تمر', en:'Dates', cat:'fruit', kcal:282, p:2.5, c:75, f:0.4, piece:8, pieceN:'حبة', src:'USDA' },

  tea:        { n:'أتاي بالنعناع بالسكر', en:'Mint tea', cat:'drink', kcal:20, p:0, c:5, f:0, piece:200, pieceN:'كاس', src:'حساب' },
  water:      { n:'ما', en:'Water', cat:'drink', kcal:0, p:0, c:0, f:0, src:'—' },

  harira:     { n:'حريرة', en:'Harira', cat:'dish', kcal:83, p:6.8, c:5.6, f:3.2, piece:250, pieceN:'طبق', src:'Voedingscentrum', note:'208 كالوري و16.9غ بروتين فـ250غ. الرقم كيتبدل بزاف حسب اللحم والقطاني.' },
  tagine_ch:  { n:'طاجين دجاج', en:'Chicken tagine', cat:'dish', kcal:130, p:12, c:5, f:7, src:'تقدير', note:'تقدير: دجاج + بصلة + زيت. إلا كان الزيت بزاف، زيد 30-40 كالوري لكل معلقة.' },
  tagine_bf:  { n:'طاجين لحم', en:'Beef tagine', cat:'dish', kcal:180, p:15, c:5, f:11, src:'تقدير' },
  shakshuka:  { n:'شكشوكة', en:'Shakshuka', cat:'dish', kcal:120, p:6.5, c:5, f:8.5, src:'حساب' },
  chicken_whole:{ n:'دجاج كامل مطبوخ', en:'Whole chicken', cat:'protein', kcal:190, p:27, c:0, f:9, src:'USDA' },
  liver:      { n:'كبدة مطبوخة', en:'Liver', cat:'protein', kcal:167, p:24.5, c:0.9, f:6.5, src:'USDA' },
  plaice:     { n:'حوت بلاص', en:'Plaice', cat:'protein', kcal:86, p:18.5, c:0, f:1.5, src:'USDA' },
  sardine_can:{ n:'سردين مصبر', en:'Canned sardines', cat:'protein', kcal:208, p:24.6, c:0, f:11.5, src:'USDA' },
  mortadella: { n:'مرتديلا', en:'Mortadella', cat:'protein', kcal:311, p:13, c:3, f:28, src:'USDA' },
  lben:       { n:'لبن / رايب', en:'Buttermilk', cat:'dairy', kcal:40, p:3.3, c:4.8, f:0.9, src:'USDA' },
  cream_cheese:{ n:'جبن كريمي', en:'Cream cheese', cat:'dairy', kcal:342, p:6, c:4, f:34, src:'USDA' },
  cheese_tri: { n:'جبن مثلث', en:'Cheese triangle', cat:'dairy', kcal:245, p:7.5, c:6, f:21, src:'تقدير' },
  eggplant:   { n:'باذنجان', en:'Eggplant', cat:'veg', kcal:35, p:0.8, c:8.7, f:0.2, src:'USDA' },
  pumpkin:    { n:'قرعة', en:'Pumpkin', cat:'veg', kcal:26, p:1, c:6.5, f:0.1, src:'USDA' },
  green_beans:{ n:'فاصوليا خضراء', en:'Green beans', cat:'veg', kcal:31, p:1.8, c:7, f:0.1, src:'USDA' },
  turnip:     { n:'لفت', en:'Turnip', cat:'veg', kcal:28, p:0.9, c:6.4, f:0.1, src:'USDA' },
  tomato_paste:{ n:'طماطم مصبرة', en:'Tomato paste', cat:'veg', kcal:82, p:4.3, c:18.9, f:0.5, src:'USDA' },
  sweet_potato:{ n:'بطاطا حلوة', en:'Sweet potato', cat:'carb', kcal:90, p:2, c:21, f:0.1, src:'USDA' },
  flour:      { n:'طحين', en:'Flour', cat:'carb', kcal:364, p:10, c:76, f:1, src:'USDA' },
  semolina:   { n:'سميد', en:'Semolina', cat:'carb', kcal:360, p:12.7, c:73, f:1.1, src:'USDA' },
  chickpeas_can:{ n:'حمص مصبر', en:'Canned chickpeas', cat:'carb', kcal:139, p:7.1, c:22, f:2.4, src:'USDA' },
  beans_can:  { n:'لوبيا مصبرة', en:'Canned beans', cat:'carb', kcal:139, p:9.7, c:25, f:0.5, src:'USDA' },
  grapes:     { n:'عنب', en:'Grapes', cat:'fruit', kcal:69, p:0.7, c:18, f:0.2, src:'USDA' },
  melon:      { n:'دلاع', en:'Melon', cat:'fruit', kcal:34, p:0.8, c:8, f:0.2, src:'USDA' },
  avocado:    { n:'أفوكادو', en:'Avocado', cat:'fat', kcal:160, p:2, c:8.5, f:14.7, src:'USDA' },
  walnuts:    { n:'كركاع', en:'Walnuts', cat:'fat', kcal:654, p:15.2, c:13.7, f:65.2, src:'USDA' },
  sunflower_oil:{ n:'زيت المائدة', en:'Sunflower oil', cat:'fat', kcal:884, p:0, c:0, f:100, src:'USDA' },
  creatine:   { n:'كرياتين', en:'Creatine', cat:'protein', kcal:0, p:0, c:0, f:0, src:'تقدير' },
  turkey:     { n:'صدر ديك رومي مطبوخ', en:'Turkey breast', cat:'protein', kcal:135, p:29, c:0, f:1.6, src:'USDA' },
  lamb:       { n:'لحم غنمي مطبوخ', en:'Lamb', cat:'protein', kcal:258, p:25, c:0, f:16.5, src:'USDA' },
  mackerel:   { n:'ماكريل مطبوخ', en:'Mackerel', cat:'protein', kcal:205, p:19, c:0, f:13.9, src:'USDA' },
  pasta:      { n:'مكرونة مطبوخة', en:'Pasta', cat:'carb', kcal:158, p:5.8, c:30.9, f:0.9, src:'USDA' },
  peanuts:    { n:'كاوكاو', en:'Peanuts', cat:'fat', kcal:567, p:25.8, c:16.1, f:49.2, src:'USDA' },
  apple:      { n:'تفاح', en:'Apple', cat:'fruit', kcal:52, p:0.3, c:13.8, f:0.2, piece:180, pieceN:'حبة', src:'USDA' },
  couscous_d: { n:'كسكس بالخضر', en:'Couscous with veg', cat:'dish', kcal:130, p:4.5, c:22, f:3.2, src:'حساب' }
};
/* ---------- خطة النهار: 4 وجبات كتوصل للهدف ---------- */
/* كل وحدة: [مفتاح الماكلة, غرام]. المجموع كيتحسب أوتوماتيك من FOODS. */
export const PLAN = [
  { slot: 'فطور', ic: 'coffee', time: '9:30', items: [
    ['oats', 60], ['milk', 200], ['banana', 120], ['egg', 50], ['honey', 10]
  ]},
  { slot: 'غدا', ic: 'bowl', time: '14:00', items: [
    ['chicken', 100], ['rice', 300], ['salad', 100], ['bread', 100], ['olive_oil', 10]
  ]},
  { slot: 'سناك', ic: 'apple', time: '18:00', items: [
    ['greek', 150], ['almonds', 35], ['dates', 24]
  ]},
  { slot: 'عشا', ic: 'bowl', time: '22:00', items: [
    ['hake', 130], ['potato', 250], ['carrot', 80], ['olive_oil', 10], ['bread', 40]
  ]},
];

/* بدائل لكل وجبة — نفس البلاصة، ماكروز قريبة */
export const ALTS = {
  'فطور': [
    { n: 'فطور البيض الكلاسيكي', items: [['egg_fried', 92], ['bread', 80], ['tea', 200], ['greek', 100]] },
    { n: 'مسمن بالعسل + حليب', items: [['msemen', 70], ['honey', 15], ['milk', 250], ['egg', 50]] },
    { n: 'حريرة + بيض + خبز', items: [['harira', 250], ['egg', 100], ['bread', 60]] },
  ],
  'غدا': [
    { n: 'طاجين دجاج + كسكس', items: [['tagine_ch', 220], ['couscous', 200], ['salad', 100]] },
    { n: 'سردين مشوي + بطاطا', items: [['sardine', 130], ['potato', 250], ['salad', 100], ['bread', 60], ['olive_oil', 8]] },
    { n: 'كفتة + خبز + سلطة', items: [['kefta', 160], ['bread', 80], ['salad', 100], ['rice', 150]] },
  ],
  'سناك': [
    { n: 'بروتين شيك + موز', items: [['whey', 30], ['milk', 250], ['banana', 100]] },
    { n: 'بيض مسلوق + خبز', items: [['egg', 100], ['bread', 50], ['tomato', 100]] },
    { n: 'زبادي + لوز + عسل', items: [['yogurt', 170], ['almonds', 30], ['honey', 12]] },
  ],
  'عشا': [
    { n: 'دجاج مشوي + أرز', items: [['chicken', 140], ['rice', 180], ['salad', 100], ['olive_oil', 8]] },
    { n: 'عدس + خبز + بيض', items: [['lentils', 250], ['bread', 60], ['egg', 50], ['olive_oil', 10]] },
    { n: 'شكشوكة + خبز', items: [['shakshuka', 250], ['bread', 70], ['cheese', 17]] },
  ],
};

export const CATS = [
  { id: 'protein', n: 'بروتين', ic: 'bolt' },
  { id: 'carb', n: 'نشويات', ic: 'bowl' },
  { id: 'dairy', n: 'حليب وجبن', ic: 'coffee' },
  { id: 'veg', n: 'خضر', ic: 'apple' },
  { id: 'fat', n: 'دهون وحلو', ic: 'drop' },
  { id: 'fruit', n: 'فواكه', ic: 'apple' },
  { id: 'dish', n: 'أطباق واجدة', ic: 'bowl' },
  { id: 'drink', n: 'مشروبات', ic: 'coffee' },
];

export function macrosOf(items, mult = 1) {
  let kcal = 0, p = 0, c = 0, f = 0;
  (items || []).forEach(([id, g]) => {
    const F = FOODS[id]; if (!F) return;
    const x = (g * mult) / 100;
    kcal += F.kcal * x; p += F.p * x; c += F.c * x; f += F.f * x;
  });
  return { kcal: Math.round(kcal), p: Math.round(p * 10) / 10, c: Math.round(c * 10) / 10, f: Math.round(f * 10) / 10 };
}

export const planTotals = (plan = PLAN) => plan.reduce((a, m) => {
  const t = macrosOf(m.items);
  return { kcal: a.kcal + t.kcal, p: Math.round((a.p + t.p) * 10) / 10, c: a.c + t.c, f: a.f + t.f };
}, { kcal: 0, p: 0, c: 0, f: 0 });

/* الماكروز المستهدفة من المصادر:
   - بروتين 1.4–2.0 غ/كغ/يوم (ISSN 2017). 61 كغ × 1.8 = ~110 غ، الهدف 125 غ كاين فالمجال.
   - السعرات: Mifflin-St Jeor → BMR ≈ 1,617، ×1.45 (نشاط خفيف) ≈ 2,345 → 2,400 هدف معقول للزيادة البطيئة. */
