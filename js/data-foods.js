/* صعود — قاعدة الماكلة
   كل قيمة لكل 100 غ (ولا 100 مل للسوائل).
   src: المصدر. "USDA" = USDA FoodData Central، "MyFoodData" = MyFoodData (مسمن، بيانات مستعمل)،
   "Voedingscentrum" = المركز الهولندي للتغذية (حريرة)، "حساب" = محسوب من مكونات الطبق.
   "تقدير" = ما لقيتش مصدر رسمي، القيمة تقديرية. */

const FOODS = {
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
  couscous_d: { n:'كسكس بالخضر', en:'Couscous with veg', cat:'dish', kcal:130, p:4.5, c:22, f:3.2, src:'حساب' }
};

/* أطباق جاهزة — المكونات بالغرام. الماكروز كتتحسب من FOODS. */
const MEALS = [
  { id:'m1', n:'فطور البيض الكلاسيكي', slot:'breakfast', why:'أسرع فطور بروتيني، 3 بيضات',
    items:[['egg_fried',92],['bread',80],['tea',200]] },
  { id:'m2', n:'مسمن بالعسل + حليب', slot:'breakfast', why:'كالوري عالي، مزيان نهار التمرين',
    items:[['msemen',70],['honey',15],['milk',200]] },
  { id:'m3', n:'حريرة + بيض', slot:'breakfast', why:'حريرة كتشبع وكتزيد البروتين',
    items:[['harira',250],['bread',60],['egg',50]] },
  { id:'m4', n:'طاجين دجاج + كسكس', slot:'lunch', why:'غدا كامل، بروتين مزيان',
    items:[['tagine_ch',200],['couscous',150],['salad',80]] },
  { id:'m5', n:'سردين مشوي + بطاطا', slot:'lunch', why:'أرخص بروتين وأحسن أوميغا 3',
    items:[['sardine',120],['potato',200],['salad',100],['olive_oil',5]] },
  { id:'m6', n:'لوبيا + خبز', slot:'lunch', why:'رخيص، ألياف، بروتين نباتي',
    items:[['beans',250],['bread',60],['olive_oil',10]] },
  { id:'m7', n:'تونة + خبز + طماطم', slot:'lunch', why:'بلا طياب، 10 دقايق',
    items:[['tuna_w',100],['bread',80],['tomato',100],['olive_oil',5]] },
  { id:'m8', n:'كسكس بالخضر + حمص', slot:'lunch', why:'غدا نباتي كامل',
    items:[['couscous',200],['carrot',80],['zucchini',80],['chickpeas',80],['olive_oil',8]] },
  { id:'m9', n:'شكشوكة + خبز', slot:'dinner', why:'عشا خفيف وسريع',
    items:[['shakshuka',250],['bread',60]] },
  { id:'m10', n:'دجاج مشوي + أرز', slot:'lunch', why:'أعلى بروتين فالقائمة (62غ)',
    items:[['chicken',180],['rice',200],['salad',100]] },
  { id:'m11', n:'زبادي يوناني + لوز + موز', slot:'snack', why:'سناك 24غ بروتين بلا طياب',
    items:[['greek',170],['almonds',25],['banana',120]] },
  { id:'m12', n:'شوفان بالحليب والموز', slot:'breakfast', why:'فطور كيشبع حتى الغدا',
    items:[['oats',60],['milk',200],['banana',100],['almonds',15]] },
  { id:'m13', n:'ساندويتش تونة', slot:'lunch', why:'للخروج، كيدار فـ5 دقايق',
    items:[['tuna_w',100],['bread',80],['tomato',50],['salad',30],['olive_oil',5]] },
  { id:'m14', n:'كفتة + خبز + سلطة', slot:'lunch', why:'46غ بروتين، الطبق المغربي رقم 1',
    items:[['kefta',150],['bread',60],['salad',100]] },
  { id:'m15', n:'عدس + خبز', slot:'dinner', why:'عشا رخيص كيشبع',
    items:[['lentils',300],['bread',60],['olive_oil',10]] },
  { id:'m16', n:'حوت أبيض + بطاطا + جزر', slot:'dinner', why:'خفيف على المعدة، بروتين نقي',
    items:[['hake',200],['potato',200],['carrot',80],['olive_oil',10]] },
  { id:'m17', n:'بروتين شيك + حليب + موز', slot:'snack', why:'32غ بروتين من غير ما تشبع',
    items:[['whey',30],['milk',250],['banana',100]] },
  { id:'m18', n:'بيض مسلوق + جبن + خبز', slot:'breakfast', why:'فطور بارد، كيتدار بالليل',
    items:[['egg',100],['cheese',34],['bread',60],['tea',200]] },
  { id:'m19', n:'فول مدمس + خبز', slot:'breakfast', why:'فطور مغربي كلاسيكي بالبروتين',
    items:[['fava',250],['bread',60],['olive_oil',10],['tomato',50]] },
  { id:'m20', n:'زبادي يوناني بالعسل واللوز', slot:'dinner', why:'عشا خفيف إلا فات النهار بالكالوري',
    items:[['greek',200],['honey',10],['almonds',20]] },
  { id:'m21', n:'دجاج + خبز + سلطة (بلا طياب)', slot:'lunch', why:'إلا بقا دجاج مشوي من البارح',
    items:[['chicken',150],['bread',60],['salad',100],['olive_oil',5]] },
  { id:'m22', n:'حريرة + تونة + خبز', slot:'dinner', why:'عشا سريع فـ10 دقايق',
    items:[['harira',250],['tuna_w',80],['bread',40]] }
];

const PANTRY_CATS = [
  { id:'protein', n:'بروتين' },
  { id:'carb',    n:'نشويات' },
  { id:'dairy',   n:'حليب وجبن' },
  { id:'veg',     n:'خضر' },
  { id:'fat',     n:'دهون وحلو' },
  { id:'fruit',   n:'فواكه' },
  { id:'dish',    n:'أطباق واجدة' }
];
