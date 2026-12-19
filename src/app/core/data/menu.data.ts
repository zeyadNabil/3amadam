import { Product } from '@core/models/product.model';

import {
  productBreadShamiBaladi,
  productBreadShamiFaransawy,
  productSingle,
  productSize,
  productStyleSajFaransawy,
} from './menu-builders';

// Category ids are the slugs from categories.json.
const S = 'salads-appetizers';
const PB = 'potato-cheese-packets';
const EB = 'omelette-boxes';
const SW = 'sweets';
const DR = 'drinks';
const GR = 'grill-rolls';
const PA = 'pasta';
const PS = 'potato-sandwiches';
const ES = 'egg-omelette-sandwiches';
const MX = 'mix-sandwiches';
const FD = 'falafel-discs';
const FS = 'falafel-sandwiches';
const MC = 'meat-chicken-sandwiches';
const FO = 'foul-sandwiches';
const AM = 'adam-meals';

export const MENU_PRODUCTS: Product[] = [
  productSize('musakka', S, 'مسقعة', { s: 20, m: 25, l: 40 }),
  productSize('shakshuka-salad', S, 'شكشوكة', { s: 25, m: 35, l: 45 }),
  productSize('baba-ghanoush', S, 'بابا غنوج', { s: 22, m: 35, l: 45 }),
  productSize('cheese-tomato', S, 'جبنة بالطماطم', { s: 25, m: 35, l: 45 }),
  productSize('fried-eggplant', S, 'باذنجان مقلي', { s: 12, m: 20, l: 25 }),
  productSize('old-cheese', S, 'جبنة قديمة', { s: 25, m: 35, l: 45 }),
  productSize('mashed-potato-salad', S, 'بطاطس مهروسة', { s: 20, m: 25, l: 30 }),
  productSize('pickled-eggplant', S, 'باذنجان مخلل', { s: 15, m: 20, l: 25 }),
  productSize('salad-baladi', S, 'سلطة بلدي', { s: 10, m: 15 }),
  productSize('pickle', S, 'مخلل', { s: 10, m: 15, l: 20 }),
  productSingle('tahina', S, 'طحينة', 15),
  productSingle('arugula-pack', S, 'باكيت جرجير', 10),
  productSingle('seasoned-tomato', S, 'طماطم متبلة', 15),

  productSize('pot-fingers', PB, 'باكيت بطاطس صوابع', { s: 10, m: 20, l: 30 }),
  productSize('pot-chips', PB, 'باكيت بطاطس شيبسي', { s: 10, m: 20, l: 30 }),
  productSingle('fried-cheese-pack', PB, 'باكيت جبنة مقلية', 55),

  productSingle('box-boiled-egg', EB, 'علبة بيض مسلوق', 25),
  productSingle('box-omelette-plain', EB, 'علبة أومليت سادة', 35),
  productSingle('box-omelette-basterma', EB, 'علبة أومليت بسطرمة', 45),
  productSingle('box-omelette-pizza', EB, 'علبة أومليت بيتزا', 40),
  productSingle('box-omelette-alex-basterma', EB, 'علبة أومليت اسكندراني بالبسطرمة', 45),
  productSingle('box-omelette-adam', EB, 'علبة أومليت عم آدم', 35),
  productSingle('box-omelette-kiri', EB, 'علبة أومليت كيري', 50),
  productSingle('box-omelette-cheddar', EB, 'علبة أومليت شيدر', 50),
  productSingle('box-omelette-rumi', EB, 'علبة أومليت رومي', 45),
  productSingle('box-omelette-sausage', EB, 'علبة أومليت سجق', 45),
  productSingle('box-omelette-mixed-cheese', EB, 'علبة أومليت مكس جبن', 50),

  productBreadShamiFaransawy('sweet-halawa', SW, 'حلاوة سادة', { shami: 12, faransawy: 18 }),
  productBreadShamiFaransawy('sweet-jam', SW, 'مربى سادة', { shami: 12, faransawy: 18 }),
  productBreadShamiFaransawy('sweet-jam-cream', SW, 'مربى بالقشطة', { shami: 20, faransawy: 25 }),
  productBreadShamiFaransawy('sweet-halawa-cream', SW, 'حلاوة بالقشطة', { shami: 20, faransawy: 25 }),
  productBreadShamiFaransawy('sweet-dynamite', SW, 'ساندوتش ديناميت', {
    shami: 20,
    faransawy: 25,
  }),

  productSingle('drink-water', DR, 'مياه معدنية', 6),
  productSingle('drink-soft', DR, 'بيبسي - سفن أب - ميرندا', 20),
  productSingle('drink-redbull', DR, 'ريد بول', 65),
  productSingle('drink-sting', DR, 'ستنج', 25),
  productSingle('drink-tea', DR, 'شاي', 0, {
    isHallOnly: true,
    description: 'مجاني مع وجبات الصالة',
    tags: ['مجاني'],
  }),
  productSingle('drink-coffee', DR, 'قهوة', 20),

  productStyleSajFaransawy('roll-falafel', GR, 'رول فلافل', { saj: 25, faransawy: 27 }),
  productStyleSajFaransawy('roll-falafel-potato', GR, 'رول فلافل بالبطاطس', { saj: 25 }),
  productStyleSajFaransawy('roll-falafel-fried-egg', GR, 'رول فلافل بالبيض المقلي', {
    saj: 27,
    faransawy: 29,
  }),
  productStyleSajFaransawy('roll-falafel-boiled-egg', GR, 'رول فلافل بالبيض المسلوق', {
    saj: 25,
    faransawy: 27,
  }),
  productStyleSajFaransawy('roll-falafel-kiri', GR, 'رول فلافل كيري', { saj: 40, faransawy: 40 }),
  productStyleSajFaransawy('roll-falafel-basterma', GR, 'رول فلافل بسطرمة', {
    saj: 40,
    faransawy: 40,
  }),
  productStyleSajFaransawy('roll-falafel-basterma-kiri', GR, 'رول فلافل بسطرمة وكيري', {
    saj: 40,
    faransawy: 40,
  }),
  productStyleSajFaransawy('roll-omelette-plain', GR, 'رول أومليت سادة', { saj: 30, faransawy: 35 }),
  productStyleSajFaransawy('roll-omelette-basterma', GR, 'رول أومليت بالبسطرمة', {
    saj: 35,
    faransawy: 37,
  }),
  productStyleSajFaransawy('roll-potato-syrian', GR, 'رول بطاطس سوري', { saj: 40, faransawy: 40 }),
  productStyleSajFaransawy('roll-potato-egg', GR, 'رول بطاطس بالبيض', { saj: 40, faransawy: 40 }),
  productStyleSajFaransawy('roll-potato-mixed-cheese', GR, 'رول بطاطس مكس جبن', {
    saj: 50,
    faransawy: 55,
  }),
  productStyleSajFaransawy('roll-potato-cheddar', GR, 'رول بطاطس بصوص الشيدر', {
    saj: 40,
    faransawy: 45,
  }),

  productSingle('pasta-liver', PA, 'مكرونة بالكبدة', 50),
  productSingle('pasta-sausage', PA, 'مكرونة بالسجق', 50),
  productSingle('pasta-kofta', PA, 'مكرونة بالكفتة', 60),
  productSingle('pasta-strips', PA, 'مكرونة بالدجاج الستريبس', 80),

  productBreadShamiBaladi('pot-sw-fingers', PS, 'بطاطس صوابع', { shami: 12, baladi: 15 }),
  productBreadShamiBaladi('pot-sw-mash', PS, 'بطاطس مهروسة', { shami: 12, baladi: 15 }),
  productBreadShamiBaladi('pot-sw-chips', PS, 'بطاطس شيبسي', { shami: 12, baladi: 15 }),
  productBreadShamiBaladi('pot-sw-ketchup-mayo', PS, 'بطاطس صوابع كاتشب ومايونيز', {
    shami: 18,
    baladi: 18,
  }),
  productBreadShamiBaladi('pot-sw-cheddar', PS, 'بطاطس صوابع بصوص الشيدر', {
    shami: 20,
    baladi: 22,
  }),
  productBreadShamiBaladi('pot-sw-rumi', PS, 'بطاطس صوابع بالجبنة الرومي', {
    shami: 20,
    baladi: 22,
  }),
  productBreadShamiBaladi('pot-sw-fried-cheese', PS, 'بطاطس صوابع بالجبنة المقلية', {
    shami: 23,
    baladi: 25,
  }),
  productBreadShamiBaladi('pot-sw-kiri', PS, 'بطاطس صوابع بالجبنة الكيري', {
    shami: 22,
    baladi: 24,
  }),
  productBreadShamiBaladi('pot-sw-boiled-egg', PS, 'بطاطس صوابع بالبيض المسلوق', {
    shami: 18,
    baladi: 20,
  }),
  productBreadShamiBaladi('pot-sw-fried-egg', PS, 'بطاطس صوابع بالبيض المقلي', {
    shami: 23,
    baladi: 25,
  }),
  productBreadShamiBaladi('pot-sw-mozzarella', PS, 'بطاطس صوابع بالموتزاريلا', {
    shami: 22,
    baladi: 25,
  }),
  productBreadShamiBaladi('pot-sw-eggplant', PS, 'بطاطس صوابع بالباذنجان', {
    shami: 15,
    baladi: 17,
  }),
  productBreadShamiBaladi('pot-sw-baba', PS, 'بطاطس صوابع بالبابا غنوج', {
    shami: 18,
    baladi: 20,
  }),
  productBreadShamiBaladi('pot-sw-mash-boiled', PS, 'بطاطس مهروسة بالبيض المسلوق', {
    shami: 18,
    baladi: 20,
  }),
  productBreadShamiBaladi('pot-sw-mash-fried', PS, 'بطاطس مهروسة بالبيض المقلي', {
    shami: 20,
    baladi: 22,
  }),
  productBreadShamiBaladi('pot-sw-mash-rumi', PS, 'بطاطس مهروسة بالجبنة الرومي', {
    shami: 18,
    baladi: 20,
  }),

  productBreadShamiBaladi('egg-sw-boiled', ES, 'بيض مسلوق', { shami: 12, baladi: 12 }),
  productBreadShamiBaladi('egg-sw-omelette-plain', ES, 'أومليت سادة', { shami: 15, baladi: 15 }),
  productBreadShamiBaladi('egg-sw-omelette-basterma', ES, 'أومليت بسطرمة', {
    shami: 18,
    baladi: 20,
  }),
  productBreadShamiBaladi('egg-sw-omelette-sausage', ES, 'أومليت بالسجق', {
    shami: 18,
    baladi: 20,
  }),
  productBreadShamiBaladi('egg-sw-omelette-rumi', ES, 'أومليت بالجبنة الرومي', {
    shami: 18,
    baladi: 20,
  }),
  productBreadShamiBaladi('egg-sw-omelette-kiri', ES, 'أومليت كيري', { shami: 20, baladi: 22 }),
  productBreadShamiBaladi('egg-sw-omelette-pizza', ES, 'أومليت بيتزا', { shami: 18, baladi: 20 }),
  productBreadShamiBaladi('egg-sw-omelette-alex', ES, 'أومليت اسكندراني بالبسطرمة', {
    shami: 22,
    baladi: 25,
  }),
  productBreadShamiBaladi('egg-sw-shakshuka', ES, 'شكشوكة', { shami: 12, baladi: 15 }),
  productBreadShamiBaladi('egg-sw-omelette-adam', ES, 'أومليت عم آدم', { shami: 20, baladi: 22 }),

  productBreadShamiBaladi('mix-sw-baba', MX, 'بابا غنوج', { shami: 13, baladi: 14 }),
  productBreadShamiBaladi('mix-sw-cottage-tomato', MX, 'جبنة قريش بالطماطم', {
    shami: 12,
    baladi: 13,
  }),
  productBreadShamiBaladi('mix-sw-old-cheese-tomato', MX, 'جبنة قديمة بالطماطم', {
    shami: 12,
    baladi: 13,
  }),
  productBreadShamiBaladi('mix-sw-musakka', MX, 'مسقعة', { shami: 12, baladi: 13 }),
  productBreadShamiBaladi('mix-sw-eggplant', MX, 'باذنجان', { shami: 12, baladi: 13 }),
  productBreadShamiBaladi('mix-sw-fried-cheese', MX, 'جبنة مقلية', { shami: 30 }),

  productSingle('disc-falafel', FD, 'قرص طعمية عادي', 2),
  productSingle('disc-falafel-lg', FD, 'قرص طعمية كبير', 6),
  productSingle('disc-falafel-stuffed', FD, 'قرص طعمية محشية', 7),
  productSingle('disc-falafel-basterma', FD, 'قرص طعمية بسطرمة', 15),
  productSingle('disc-falafel-kiri', FD, 'قرص طعمية كيري', 15),
  productSingle('disc-falafel-basterma-kiri', FD, 'قرص طعمية كيري وبسطرمة', 20),
  productSingle('disc-falafel-rumi', FD, 'قرص طعمية بالجبنة الرومي', 15),
  productSingle('disc-falafel-lemon', FD, 'قرص طعمية ليمون معصفر', 12),
  productSingle('disc-falafel-alex', FD, 'قرص طعمية اسكندراني', 12),
  productSingle('disc-eggah-1', FD, 'قرص عجة بيضة واحدة', 12),
  productSingle('disc-eggah-2', FD, 'قرص عجة 2 بيضة', 25),

  productBreadShamiBaladi('fal-sw-plain', FS, 'طعمية عادية', { shami: 10, baladi: 10 }),
  productBreadShamiBaladi('fal-sw-stuffed', FS, 'طعمية محشية', { shami: 12, baladi: 12 }),
  productBreadShamiBaladi('fal-sw-alex', FS, 'طعمية اسكندراني', { shami: 12, baladi: 12 }),
  productBreadShamiBaladi('fal-sw-lemon', FS, 'طعمية بالليمون المعصفر', { shami: 12, baladi: 14 }),
  productBreadShamiBaladi('fal-sw-kiri', FS, 'طعمية كيري', { shami: 17, baladi: 20 }),
  productBreadShamiBaladi('fal-sw-basterma', FS, 'طعمية بالبسطرمة', { shami: 18, baladi: 20 }),
  productBreadShamiBaladi('fal-sw-basterma-kiri', FS, 'طعمية بسطرمة وكيري', {
    shami: 22,
    baladi: 25,
  }),
  productBreadShamiBaladi('fal-sw-mixed-cheese', FS, 'طعمية مكس جبن', { shami: 17, baladi: 20 }),
  productBreadShamiBaladi('fal-sw-baba', FS, 'طعمية بابا غنوج', { shami: 15, baladi: 17 }),
  productBreadShamiBaladi('fal-sw-eggplant', FS, 'طعمية بالباذنجان', { shami: 12, baladi: 15 }),
  productBreadShamiBaladi('fal-sw-tahabish', FS, 'طعمية تحابيش', { shami: 15, baladi: 17 }),
  productBreadShamiBaladi('fal-sw-boiled-egg', FS, 'طعمية بيض مسلوق', { shami: 17, baladi: 17 }),
  productBreadShamiBaladi('fal-sw-fried-egg', FS, 'طعمية بيض مقلي', { shami: 18, baladi: 20 }),
  productBreadShamiBaladi('fal-sw-potato', FS, 'طعمية بالبطاطس', { shami: 15, baladi: 15 }),
  productBreadShamiBaladi('fal-sw-rumi', FS, 'طعمية بالجبنة الرومي', { shami: 18, baladi: 18 }),
  productBreadShamiBaladi('fal-sw-eggah-baladi', FS, 'عجة بلدي', { shami: 14, baladi: 15 }),
  productBreadShamiBaladi('fal-sw-kashkawan', FS, 'طعمية جبن قشقوان', { shami: 18, baladi: 20 }),

  productStyleSajFaransawy('meat-liver-alex', MC, 'كبدة اسكندراني', { faransawy: 30 }),
  productStyleSajFaransawy('meat-sausage', MC, 'سجق', { faransawy: 30 }),
  productStyleSajFaransawy('meat-kofta', MC, 'كفتة', { faransawy: 35 }),
  productStyleSajFaransawy('meat-strips', MC, 'دجاج ستريبس', { saj: 60, faransawy: 60 }),
  productStyleSajFaransawy('meat-hawawshi', MC, 'حواوشي رغيف بلدي', { saj: 50 }),

  productBreadShamiBaladi('foul-plain', FO, 'فول عادي', { shami: 10, baladi: 10 }),
  productBreadShamiBaladi('foul-hot-oil', FO, 'فول زيت حار', { shami: 10, baladi: 10 }),
  productBreadShamiBaladi('foul-olive-oil', FO, 'فول زيت زيتون', { shami: 13, baladi: 13 }),
  productBreadShamiBaladi('foul-butter', FO, 'فول بالزبدة', { shami: 12, baladi: 14 }),
  productBreadShamiBaladi('foul-ghee', FO, 'فول بالسمنة البلدي', { shami: 12, baladi: 14 }),
  productBreadShamiBaladi('foul-alex', FO, 'فول اسكندراني', { shami: 12, baladi: 13 }),
  productBreadShamiBaladi('foul-special', FO, 'فول سبيشيال', { shami: 12, baladi: 12 }),
  productBreadShamiBaladi('foul-lemon', FO, 'فول ليمون معصفر', { shami: 12, baladi: 12 }),
  productBreadShamiBaladi('foul-meat', FO, 'فول باللحمة', { shami: 20, baladi: 20 }),
  productBreadShamiBaladi('foul-basterma', FO, 'فول بالبسطرمة', { shami: 20, baladi: 20 }),
  productBreadShamiBaladi('foul-boiled-egg', FO, 'فول بالبيض المسلوق', { shami: 15, baladi: 15 }),
  productBreadShamiBaladi('foul-fried-egg', FO, 'فول بالبيض المقلي', { shami: 18, baladi: 18 }),
  productBreadShamiBaladi('foul-baba', FO, 'فول بابا غنوج', { shami: 15, baladi: 15 }),
  productBreadShamiBaladi('foul-on-falafel', FO, 'فول على فلافل', { shami: 12, baladi: 14 }),
  productBreadShamiBaladi('foul-dynamite', FO, 'فول ديناميت', { shami: 18, baladi: 20 }),
  productBreadShamiBaladi('foul-sauce', FO, 'فول بالصلصة', { shami: 12, baladi: 12 }),

  productSingle('meal-adam-1', AM, 'وجبة عم آدم', 40, {
    isHallOnly: true,
    isFeatured: true,
    description: 'فول + طعمية + باذنجان + سلطة + عيش',
  }),
  productSingle('meal-adam-2', AM, 'وجبة عم آدم 2', 50, {
    isHallOnly: true,
    isFeatured: true,
    description: 'فول + طعمية + باذنجان + بطاطس + سلطة + عيش',
  }),
  productSingle('meal-adam-3', AM, 'وجبة عم آدم 3', 60, {
    isHallOnly: true,
    isFeatured: true,
    description: 'فول + طعمية + باذنجان + بطاطس + بيض + سلطة + عيش',
  }),
];

// Fix dynamite sandwich description
const dynamite = MENU_PRODUCTS.find((p) => p.id === 'sweet-dynamite');
if (dynamite) {
  dynamite.description = 'قشطة + حلاوة + مربى + عسل';
}