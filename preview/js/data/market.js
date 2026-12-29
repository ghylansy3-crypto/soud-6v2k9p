/* صعود — سوق المغرب: مكونات + أثمنة (نسخة 2)
   المصدر الأساسي: Numbeo — Supermarket Prices in Morocco (تحديث 28 دجنبر 2026، من كتالوغات السوبرماركي المغربي)
   https://www.numbeo.com/grocery-prices/country_result.jsp?country=Morocco
   ثاني: Numbeo — Food Prices in Casablanca (دجنبر 2026)
   https://www.numbeo.com/food-prices/in/Casablanca
   سردين: هبة بريس، سوق الدار البيضاء، مارس 2025 (قديم — الثمن الحالي غالباً أعلى)
   unit: الوحدة اللي كيتشرى بها · g: غرام ديال الماكلة كيف ما كتاكل من بعد الطبخ · mad: الثمن */

export const MARKET_SRC = {
  numbeo: { n: 'Numbeo — سوبرماركي المغرب، 28 دجنبر 2026', url: 'https://www.numbeo.com/grocery-prices/country_result.jsp?country=Morocco' },
  numbeo_food: { n: 'Numbeo — ماكلة الدار البيضاء، دجنبر 2026', url: 'https://www.numbeo.com/food-prices/in/Casablanca' },
  press: { n: 'هبة بريس — سوق البيضاء، مارس 2025 (قديم)', url: 'https://ar.hibapress.com/details-606054.html' },
  est: { n: 'تقدير ديالنا (ما لقيناش ثمن منشور)', url: '' },
};

export const MARKET = [
  // ---------- لحوم ----------
  { id: 'chicken_whole', n: 'دجاج كامل', cat: 'لحوم', unit: 'كغ', g: 700, mad: 44.9, src: 'numbeo', note: '700غ ماكلة من كل كيلو' },
  { id: 'chicken', n: 'صدر دجاج', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 75, src: 'numbeo_food', note: 'السوبرماركي 88.5 د' },
  { id: 'chicken_thigh', n: 'فخد دجاج', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 50, src: 'numbeo' },
  { id: 'turkey', n: 'صدر ديك رومي', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 78, src: 'numbeo' },
  { id: 'beef', n: 'لحم مفروم (سوق)', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 110, src: 'est', note: 'السوبرماركي فـNumbeo: 133 د/كغ' },
  { id: 'kefta', n: 'كفتة', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 110, src: 'est', note: 'نفس اللحم المفروم' },
  { id: 'lamb', n: 'لحم غنمي (فخد)', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 173, src: 'numbeo' },
  { id: 'liver', n: 'كبدة', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 35, src: 'est' },
  { id: 'mortadella', n: 'مرتديلا / سلامي', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 28.6, src: 'numbeo' },

  // ---------- حوت ----------
  { id: 'sardine', n: 'سردين طري', cat: 'حوت', unit: 'كغ', g: 1000, mad: 18, src: 'press', note: 'ثمن مارس 2025 — تحقق منو فسوقك' },
  { id: 'mackerel', n: 'ماكريل', cat: 'حوت', unit: 'كغ', g: 1000, mad: 91, src: 'numbeo' },
  { id: 'hake', n: 'حوت أبيض مجمد (فيلية)', cat: 'حوت', unit: 'كغ', g: 1000, mad: 56, src: 'numbeo' },
  { id: 'plaice', n: 'حوت بلاص', cat: 'حوت', unit: 'كغ', g: 1000, mad: 25, src: 'est', note: 'حوت رخيص، الثمن كيتبدل بزاف' },
  { id: 'tuna_w', n: 'تونة فالما (علبة)', cat: 'حوت', unit: 'علبة 150غ', g: 120, mad: 19.6, src: 'numbeo' },
  { id: 'tuna_o', n: 'تونة فالزيت (علبة)', cat: 'حوت', unit: 'علبة 150غ', g: 120, mad: 19.6, src: 'numbeo' },
  { id: 'sardine_can', n: 'سردين مصبر (علبة)', cat: 'حوت', unit: 'علبة 125غ', g: 125, mad: 7.95, src: 'numbeo' },

  // ---------- بيض ----------
  { id: 'egg', n: 'بيض', cat: 'بيض', unit: 'حبة', g: 50, mad: 2.25, src: 'numbeo', note: '30 حبة = 67.4 د' },

  // ---------- بقول ----------
  { id: 'lentils', n: 'عدس', cat: 'بقول', unit: 'نص كيلو جاف', g: 1250, mad: 12.5, src: 'numbeo', note: 'الجاف كيعطي 2.5× مطبوخ' },
  { id: 'chickpeas', n: 'حمص جاف', cat: 'بقول', unit: 'كغ جاف', g: 2200, mad: 27.2, src: 'numbeo' },
  { id: 'chickpeas_can', n: 'حمص مصبر (علبة)', cat: 'بقول', unit: 'علبة 400غ', g: 240, mad: 13.3, src: 'numbeo' },
  { id: 'beans', n: 'لوبيا جافة', cat: 'بقول', unit: 'كغ جاف', g: 2200, mad: 32.5, src: 'numbeo' },
  { id: 'beans_can', n: 'لوبيا مصبرة (علبة)', cat: 'بقول', unit: 'علبة 400غ', g: 240, mad: 20.2, src: 'numbeo' },
  { id: 'fava', n: 'فول جاف', cat: 'بقول', unit: 'كغ جاف', g: 2200, mad: 16, src: 'est' },

  // ---------- حليب و مشتقات ----------
  { id: 'milk', n: 'حليب نص دسم', cat: 'حليب و مشتقات', unit: 'لتر', g: 1030, mad: 12, src: 'numbeo' },
  { id: 'lben', n: 'لبن / رايب', cat: 'حليب و مشتقات', unit: 'كاس 200مل', g: 200, mad: 5, src: 'est' },
  { id: 'yogurt', n: 'زبادي', cat: 'حليب و مشتقات', unit: 'كغ', g: 1000, mad: 22.7, src: 'numbeo' },
  { id: 'greek', n: 'زبادي يوناني', cat: 'حليب و مشتقات', unit: 'كغ', g: 1000, mad: 71, src: 'numbeo' },
  { id: 'cheese', n: 'جبن إيدام', cat: 'حليب و مشتقات', unit: 'كغ', g: 1000, mad: 108.75, src: 'numbeo' },
  { id: 'cheese_tri', n: 'جبن مثلث', cat: 'حليب و مشتقات', unit: 'مثلث 17غ', g: 17, mad: 1.5, src: 'est' },
  { id: 'cream_cheese', n: 'جبن كريمي', cat: 'حليب و مشتقات', unit: 'كغ', g: 1000, mad: 91, src: 'numbeo' },
  { id: 'butter', n: 'زبدة', cat: 'زيوت و دهون', unit: 'كغ', g: 1000, mad: 115.2, src: 'numbeo' },

  // ---------- نشويات ----------
  { id: 'rice', n: 'أرز طويل', cat: 'نشويات', unit: 'كغ جاف', g: 2800, mad: 24.75, src: 'numbeo', note: 'كغ جاف = 2.8 كغ مطبوخ' },
  { id: 'pasta', n: 'مكرونة', cat: 'نشويات', unit: 'نص كيلو جاف', g: 1250, mad: 12.74, src: 'numbeo' },
  { id: 'couscous', n: 'كسكس', cat: 'نشويات', unit: 'نص كيلو جاف', g: 1000, mad: 8.25, src: 'numbeo' },
  { id: 'oats', n: 'شوفان', cat: 'نشويات', unit: 'نص كيلو', g: 500, mad: 15.6, src: 'numbeo' },
  { id: 'potato', n: 'بطاطا', cat: 'نشويات', unit: 'كغ', g: 1000, mad: 9.2, src: 'numbeo' },
  { id: 'sweet_potato', n: 'بطاطا حلوة', cat: 'نشويات', unit: 'كغ', g: 1000, mad: 13, src: 'numbeo' },
  { id: 'bread', n: 'خبز مغربي', cat: 'نشويات', unit: 'نص كيلو', g: 500, mad: 10.82, src: 'numbeo' },
  { id: 'baguette', n: 'خبز فرنسي', cat: 'نشويات', unit: 'وحدة 250غ', g: 250, mad: 2.53, src: 'numbeo' },
  { id: 'flour', n: 'طحين', cat: 'نشويات', unit: 'كغ', g: 1000, mad: 5.99, src: 'numbeo' },
  { id: 'semolina', n: 'سميد', cat: 'نشويات', unit: 'نص كيلو', g: 500, mad: 6.5, src: 'numbeo' },
  { id: 'msemen', n: 'مسمن', cat: 'نشويات', unit: 'حبة 70غ', g: 70, mad: 2, src: 'est' },
  { id: 'baghrir', n: 'بغرير', cat: 'نشويات', unit: 'حبة 60غ', g: 60, mad: 1.5, src: 'est' },
  { id: 'harcha', n: 'حرشة', cat: 'نشويات', unit: 'حبة 70غ', g: 70, mad: 2, src: 'est' },

  // ---------- خضر ----------
  { id: 'tomato', n: 'طماطم', cat: 'خضر', unit: 'كغ', g: 1000, mad: 12.75, src: 'numbeo' },
  { id: 'onion', n: 'بصل', cat: 'خضر', unit: 'كغ', g: 1000, mad: 8.96, src: 'numbeo' },
  { id: 'carrot', n: 'جزر', cat: 'خضر', unit: 'كغ', g: 1000, mad: 8.25, src: 'numbeo' },
  { id: 'zucchini', n: 'كوسة', cat: 'خضر', unit: 'كغ', g: 1000, mad: 17.5, src: 'numbeo' },
  { id: 'pepper', n: 'فلفل', cat: 'خضر', unit: 'كغ', g: 1000, mad: 19.4, src: 'numbeo' },
  { id: 'eggplant', n: 'باذنجان', cat: 'خضر', unit: 'كغ', g: 1000, mad: 9.25, src: 'numbeo' },
  { id: 'pumpkin', n: 'قرعة', cat: 'خضر', unit: 'كغ', g: 1000, mad: 12, src: 'numbeo' },
  { id: 'green_beans', n: 'فاصوليا خضراء', cat: 'خضر', unit: 'كغ', g: 1000, mad: 29.25, src: 'numbeo' },
  { id: 'salad', n: 'خس / شلاضة', cat: 'خضر', unit: 'راس', g: 200, mad: 7.67, src: 'numbeo' },
  { id: 'turnip', n: 'لفت', cat: 'خضر', unit: 'كغ', g: 1000, mad: 7, src: 'est' },
  { id: 'tomato_paste', n: 'طماطم مصبرة', cat: 'خضر', unit: 'علبة 200غ', g: 200, mad: 9.48, src: 'numbeo' },

  // ---------- فواكه ----------
  { id: 'banana', n: 'موز', cat: 'فواكه', unit: 'كغ', g: 1000, mad: 19, src: 'numbeo' },
  { id: 'orange', n: 'برتقال', cat: 'فواكه', unit: 'كغ', g: 1000, mad: 10.72, src: 'numbeo' },
  { id: 'apple', n: 'تفاح', cat: 'فواكه', unit: 'كغ', g: 1000, mad: 34.5, src: 'numbeo' },
  { id: 'grapes', n: 'عنب', cat: 'فواكه', unit: 'كغ', g: 1000, mad: 18.43, src: 'numbeo' },
  { id: 'melon', n: 'دلاع', cat: 'فواكه', unit: 'كغ', g: 1000, mad: 9.83, src: 'numbeo' },
  { id: 'avocado', n: 'أفوكادو', cat: 'فواكه', unit: 'كغ', g: 1000, mad: 40, src: 'numbeo', note: 'غالي' },
  { id: 'dates', n: 'تمر', cat: 'فواكه', unit: 'كغ', g: 1000, mad: 60, src: 'est' },

  // ---------- زيوت و دهون ----------
  { id: 'sunflower_oil', n: 'زيت المائدة', cat: 'زيوت و دهون', unit: 'لتر', g: 920, mad: 19.75, src: 'numbeo' },
  { id: 'olive_oil', n: 'زيت الزيتون', cat: 'زيوت و دهون', unit: 'لتر', g: 920, mad: 67.5, src: 'numbeo' },
  { id: 'honey', n: 'عسل', cat: 'سكريات و مشروبات', unit: 'نص كيلو', g: 500, mad: 57.4, src: 'numbeo' },
  { id: 'sugar', n: 'سكر', cat: 'سكريات و مشروبات', unit: 'كغ', g: 1000, mad: 7.12, src: 'numbeo' },
  { id: 'tea', n: 'أتاي بالنعناع', cat: 'سكريات و مشروبات', unit: 'كاس', g: 200, mad: 0.6, src: 'est' },

  // ---------- مكسرات ----------
  { id: 'almonds', n: 'لوز', cat: 'مكسرات', unit: '100غ', g: 100, mad: 15.24, src: 'numbeo' },
  { id: 'peanuts', n: 'كاوكاو', cat: 'مكسرات', unit: 'نص كيلو', g: 500, mad: 30, src: 'est', note: 'كاوكاو مملح فـNumbeo: 140 د/كغ' },
  { id: 'walnuts', n: 'كركاع', cat: 'مكسرات', unit: 'نص كيلو', g: 500, mad: 84.88, src: 'numbeo' },

  // ---------- مكملات ----------
  { id: 'whey', n: 'ويت بروتين', cat: 'مكملات', unit: 'كغ', g: 1000, mad: 400, src: 'est' },
  { id: 'creatine', n: 'كرياتين', cat: 'مكملات', unit: '300غ', g: 300, mad: 150, src: 'est' },
];

export const MARKET_BY_ID = Object.fromEntries(MARKET.map(m => [m.id, m]));

/* درهم لكل كيلوغرام من الماكلة كيف ما هي فجدول FOODS */
export function marketPerKg(id) {
  const m = MARKET_BY_ID[id];
  if (!m || !m.g) return null;
  return m.mad / (m.g / 1000);
}

export const CATS_MARKET = [...new Set(MARKET.map(m => m.cat))];
