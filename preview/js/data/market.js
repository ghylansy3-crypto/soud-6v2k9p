/* صعود — سوق المغرب: مكونات + أثمنة
   المصدر الأساسي: Numbeo — Supermarket Prices in Morocco (تحديث 28 دجنبر 2026، من كتالوغات السوبرماركي المغربي)
   https://www.numbeo.com/grocery-prices/country_result.jsp?country=Morocco
   و Numbeo — Food Prices in Casablanca (دجنبر 2026)
   https://www.numbeo.com/food-prices/in/Casablanca
   سردين طري: هبة بريس، سوق الدار البيضاء، مارس 2025 (18 د/كغ)
   كل ثمن مكتوب شحال كتشري بيه (كيلو، لتر، علبة، حبة) و شحال من غرام ديال الماكلة كيعطي من بعد الطبخ.
   المستعمل كيقدر يبدل أي ثمن من التطبيق، و التبديل كيتسجل فـsettings.prices. */

export const MARKET_SRC = {
  numbeo: { n: 'Numbeo — أثمنة السوبرماركي فالمغرب', url: 'https://www.numbeo.com/grocery-prices/country_result.jsp?country=Morocco' },
  numbeo_food: { n: 'Numbeo — أثمنة الماكلة، الدار البيضاء', url: 'https://www.numbeo.com/food-prices/in/Casablanca' },
  press: { n: 'هبة بريس — سوق الدار البيضاء (مارس 2025)', url: 'https://ar.hibapress.com/details-606054.html' },
  est: { n: 'تقدير ديالنا (ما لقيناش ثمن منشور)', url: '' },
};

/* unit: كيتشرى بها · g: غرام ديال الماكلة اللي كتعطي من بعد الطبخ · mad: الثمن */
export const MARKET = [
  // لحوم و حوت و بيض
  { id: 'chicken', n: 'صدر دجاج', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 75, src: 'numbeo_food', note: 'السوبرماركي: 88.5 د/كغ' },
  { id: 'chicken_thigh', n: 'فخد دجاج', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 50, src: 'numbeo' },
  { id: 'turkey', n: 'صدر ديك رومي', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 78, src: 'numbeo' },
  { id: 'beef', n: 'لحم مفروم', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 133, src: 'numbeo' },
  { id: 'kefta', n: 'كفتة', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 133, src: 'numbeo' },
  { id: 'lamb', n: 'لحم غنمي (فخد)', cat: 'لحوم', unit: 'كغ', g: 1000, mad: 173, src: 'numbeo' },
  { id: 'sardine', n: 'سردين طري', cat: 'حوت', unit: 'كغ', g: 1000, mad: 18, src: 'press' },
  { id: 'mackerel', n: 'ماكريل', cat: 'حوت', unit: 'كغ', g: 1000, mad: 91, src: 'numbeo' },
  { id: 'hake', n: 'حوت أبيض (فيلية مجمد)', cat: 'حوت', unit: 'كغ', g: 1000, mad: 56, src: 'numbeo' },
  { id: 'tuna_w', n: 'تونة فالما (علبة)', cat: 'حوت', unit: 'علبة 150غ', g: 120, mad: 19.6, src: 'numbeo', note: 'مصفاة من الما' },
  { id: 'tuna_o', n: 'تونة فالزيت (علبة)', cat: 'حوت', unit: 'علبة 150غ', g: 120, mad: 19.6, src: 'numbeo' },
  { id: 'egg', n: 'بيض', cat: 'بيض', unit: 'حبة', g: 50, mad: 2.25, src: 'numbeo', note: '30 حبة = 67.4 د' },
  { id: 'egg_fried', n: 'بيض مقلي', cat: 'بيض', unit: 'حبة', g: 46, mad: 2.25, src: 'numbeo' },
  { id: 'whey', n: 'ويت بروتين', cat: 'مكملات', unit: 'كغ', g: 1000, mad: 400, src: 'est' },

  // بقول و نشويات
  { id: 'lentils', n: 'عدس', cat: 'بقول', unit: 'نص كيلو جاف', g: 1250, mad: 12.5, src: 'numbeo', note: 'الجاف كيعطي 2.5× مطبوخ' },
  { id: 'chickpeas', n: 'حمص', cat: 'بقول', unit: 'كغ جاف', g: 2200, mad: 27.2, src: 'numbeo' },
  { id: 'beans', n: 'لوبيا', cat: 'بقول', unit: 'كغ جاف', g: 2200, mad: 22, src: 'est' },
  { id: 'fava', n: 'فول', cat: 'بقول', unit: 'كغ جاف', g: 2200, mad: 16, src: 'est' },
  { id: 'rice', n: 'أرز', cat: 'نشويات', unit: 'كغ جاف', g: 2800, mad: 24.75, src: 'numbeo', note: 'أرز طويل، مطبوخ' },
  { id: 'pasta', n: 'مكرونة', cat: 'نشويات', unit: 'نص كيلو جاف', g: 1250, mad: 12.74, src: 'numbeo' },
  { id: 'couscous', n: 'كسكس', cat: 'نشويات', unit: 'نص كيلو جاف', g: 1000, mad: 8.25, src: 'numbeo' },
  { id: 'oats', n: 'شوفان', cat: 'نشويات', unit: 'نص كيلو', g: 500, mad: 15.6, src: 'numbeo' },
  { id: 'potato', n: 'بطاطا', cat: 'نشويات', unit: 'كغ', g: 1000, mad: 9.2, src: 'numbeo' },
  { id: 'bread', n: 'خبز مغربي', cat: 'نشويات', unit: 'نص كيلو', g: 500, mad: 10.82, src: 'numbeo' },
  { id: 'baguette', n: 'خبز فرنسي', cat: 'نشويات', unit: 'وحدة 250غ', g: 250, mad: 2.53, src: 'numbeo' },
  { id: 'msemen', n: 'مسمن', cat: 'نشويات', unit: 'حبة 70غ', g: 70, mad: 2, src: 'est' },
  { id: 'baghrir', n: 'بغرير', cat: 'نشويات', unit: 'حبة 60غ', g: 60, mad: 1.5, src: 'est' },
  { id: 'harcha', n: 'حرشة', cat: 'نشويات', unit: 'حبة 70غ', g: 70, mad: 2, src: 'est' },

  // حليب و مشتقات
  { id: 'milk', n: 'حليب نص دسم', cat: 'حليب', unit: 'لتر', g: 1030, mad: 12, src: 'numbeo' },
  { id: 'yogurt', n: 'زبادي', cat: 'حليب', unit: 'كغ', g: 1000, mad: 22.7, src: 'numbeo' },
  { id: 'greek', n: 'زبادي يوناني', cat: 'حليب', unit: 'كغ', g: 1000, mad: 71, src: 'numbeo' },
  { id: 'cheese', n: 'جبن', cat: 'حليب', unit: 'كغ', g: 1000, mad: 108.75, src: 'numbeo', note: 'جبن إيدام' },
  { id: 'butter', n: 'زبدة', cat: 'دهون', unit: 'كغ', g: 1000, mad: 115.2, src: 'numbeo' },

  // خضر
  { id: 'tomato', n: 'طماطم', cat: 'خضر', unit: 'كغ', g: 1000, mad: 12.75, src: 'numbeo' },
  { id: 'onion', n: 'بصل', cat: 'خضر', unit: 'كغ', g: 1000, mad: 8.96, src: 'numbeo' },
  { id: 'carrot', n: 'جزر', cat: 'خضر', unit: 'كغ', g: 1000, mad: 8.25, src: 'numbeo' },
  { id: 'zucchini', n: 'كوسة', cat: 'خضر', unit: 'كغ', g: 1000, mad: 17.5, src: 'numbeo' },
  { id: 'pepper', n: 'فلفل', cat: 'خضر', unit: 'كغ', g: 1000, mad: 19.4, src: 'numbeo' },
  { id: 'salad', n: 'خس / سلطة', cat: 'خضر', unit: 'راس', g: 200, mad: 7.67, src: 'numbeo' },

  // فواكه
  { id: 'banana', n: 'موز', cat: 'فواكه', unit: 'كغ', g: 1000, mad: 19, src: 'numbeo' },
  { id: 'orange', n: 'برتقال', cat: 'فواكه', unit: 'كغ', g: 1000, mad: 10.72, src: 'numbeo' },
  { id: 'apple', n: 'تفاح', cat: 'فواكه', unit: 'كغ', g: 1000, mad: 34.5, src: 'numbeo' },
  { id: 'dates', n: 'تمر', cat: 'فواكه', unit: 'كغ', g: 1000, mad: 60, src: 'est' },

  // دهون و مكسرات
  { id: 'olive_oil', n: 'زيت الزيتون', cat: 'دهون', unit: 'لتر', g: 920, mad: 67.5, src: 'numbeo' },
  { id: 'almonds', n: 'لوز', cat: 'مكسرات', unit: '100غ', g: 100, mad: 15.24, src: 'numbeo' },
  { id: 'peanuts', n: 'كاوكاو', cat: 'مكسرات', unit: 'نص كيلو', g: 500, mad: 30, src: 'est' },
  { id: 'honey', n: 'عسل', cat: 'دهون', unit: 'نص كيلو', g: 500, mad: 57.4, src: 'numbeo' },
  { id: 'sugar', n: 'سكر', cat: 'دهون', unit: 'كغ', g: 1000, mad: 10, src: 'est' },
  { id: 'tea', n: 'أتاي بالنعناع', cat: 'دهون', unit: 'كاس', g: 200, mad: 0.6, src: 'est' },
];

export const MARKET_BY_ID = Object.fromEntries(MARKET.map(m => [m.id, m]));

/* درهم لكل كيلوغرام من الماكلة كيف ما هي فجدول FOODS */
export function marketPerKg(id) {
  const m = MARKET_BY_ID[id];
  if (!m || !m.g) return null;
  return m.mad / (m.g / 1000);
}

export const CATS_MARKET = [...new Set(MARKET.map(m => m.cat))];
