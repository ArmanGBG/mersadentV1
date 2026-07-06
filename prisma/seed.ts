process.env.LOG_LEVELS = 'error';
import { db } from '../src/lib/db';

const categories = [
  { name: 'اندو', slug: 'endo', order: 1 },
  { name: 'توربین و آنگل', slug: 'turbine-angle', order: 2 },
  { name: 'کیورینگ لایت و جرم‌گیر', slug: 'curing-scaler', order: 3 },
  { name: 'تصویربرداری', slug: 'imaging', order: 4 },
  { name: 'موتور و میکروموتور', slug: 'motors', order: 5 },
  { name: 'یونیت و تجهیزات مطب', slug: 'clinic-equipment', order: 6 },
  { name: 'استریلیزاسیون و لوازم مصرفی', slug: 'sterilization-consumables', order: 7 },
  // Sub: endo
  { name: 'فایل اندو', slug: 'endo-files', parentId: 1, order: 1 },
  { name: 'موتور اندو + لوکیتور', slug: 'endo-motor-locator', parentId: 1, order: 2 },
  { name: 'موتور اندو', slug: 'endo-motor', parentId: 1, order: 3 },
  { name: 'لوکیتور آپکس', slug: 'apex-locator', parentId: 1, order: 4 },
  { name: 'اکتیویتور و اریگیشن', slug: 'irrigation-activator', parentId: 1, order: 5 },
  { name: 'ابتریشن', slug: 'obturation', parentId: 1, order: 6 },
  { name: 'گوتا پرچا', slug: 'gutta-percha', parentId: 1, order: 7 },
  // Sub: turbine-angle
  { name: 'توربین', slug: 'turbine', parentId: 2, order: 1 },
  { name: 'آنگل', slug: 'angle', parentId: 2, order: 2 },
  { name: 'موتور ایر', slug: 'air-motor', parentId: 2, order: 3 },
  // Sub: curing-scaler
  { name: 'کیورینگ لایت', slug: 'curing-light', parentId: 3, order: 1 },
  { name: 'اسکیلر', slug: 'scaler', parentId: 3, order: 2 },
  { name: 'بلیچینگ', slug: 'bleaching', parentId: 3, order: 3 },
  // Sub: imaging
  { name: 'رادیوگرافی', slug: 'radiography', parentId: 4, order: 1 },
  { name: 'سنسور RVG', slug: 'rvg-sensor', parentId: 4, order: 2 },
  { name: 'فسفر پلیت', slug: 'phosphor-plate', parentId: 4, order: 3 },
  { name: 'CBCT', slug: 'cbct', parentId: 4, order: 4 },
  // Sub: motors
  { name: 'میکروموتور الکتریکی', slug: 'electric-micromotor', parentId: 5, order: 1 },
  { name: 'موتور جراحی', slug: 'surgical-motor', parentId: 5, order: 2 },
  { name: 'میکروموتور لابراتوار', slug: 'lab-micromotor', parentId: 5, order: 3 },
  { name: 'موتور پروتزی و کستینگ', slug: 'prosthetic-casting-motor', parentId: 5, order: 4 },
  { name: 'پیزوسرجری', slug: 'piezosurgery', parentId: 5, order: 5 },
  // Sub: clinic-equipment
  { name: 'یونیت دندانپزشکی', slug: 'dental-unit', parentId: 6, order: 1 },
  { name: 'چراغ یونیت', slug: 'unit-light', parentId: 6, order: 2 },
  { name: 'ساکشن', slug: 'suction', parentId: 6, order: 3 },
  { name: 'کمپرسور', slug: 'compressor', parentId: 6, order: 4 },
  // Sub: sterilization-consumables
  { name: 'اتوکلاو کلاس B', slug: 'autoclave-b', parentId: 7, order: 1 },
  { name: 'اتوکلاو و استریلایزر', slug: 'autoclave-sterilizer', parentId: 7, order: 2 },
  { name: 'التراسونیک کلینر', slug: 'ultrasonic-cleaner', parentId: 7, order: 3 },
  { name: 'آمالگاماتور', slug: 'amalgamator', parentId: 7, order: 4 },
  { name: 'پولیش و لوازم پولیش', slug: 'polish', parentId: 7, order: 5 },
  { name: 'سوند و فیس‌باو', slug: 'pluggers-facebow', parentId: 7, order: 6 },
  { name: 'ایر ابریشن', slug: 'air-abrasion', parentId: 7, order: 7 },
  { name: 'تاج‌ویز و لوازم لابراتوار', slug: 'crown-bridge', parentId: 7, order: 8 },
] as const;

const brands = [
  { name: 'SD', slug: 'sd' },
  { name: 'Goldent', slug: 'goldent' },
  { name: 'COXO', slug: 'coxo' },
  { name: 'Woodpecker', slug: 'woodpecker' },
  { name: 'Wj Medical', slug: 'wj-medical' },
  { name: 'Eighteeth', slug: 'eighteeth' },
  { name: 'DTE', slug: 'dte' },
  { name: 'Marathon', slug: 'marathon' },
  { name: 'Micro NX', slug: 'micro-nx' },
  { name: 'DiaDent', slug: 'diadent' },
  { name: 'Owandy', slug: 'owandy' },
  { name: 'Euronda', slug: 'euronda' },
  { name: 'DENTUS', slug: 'dentus' },
  { name: 'Faraz', slug: 'faraz' },
  { name: 'Karen', slug: 'karen' },
  { name: 'ZEMER', slug: 'zemer' },
  { name: 'Danville', slug: 'danville' },
  { name: 'Aseptico', slug: 'aseptico' },
  { name: 'Tech Win', slug: 'tech-win' },
  { name: 'STS', slug: 'sts' },
  { name: 'SAMAN', slug: 'saman' },
  { name: 'Senator', slug: 'senator' },
  { name: 'YUWELL', slug: 'yuwell' },
  { name: 'Avico', slug: 'avico' },
  { name: 'Atrico', slug: 'atrico' },
  { name: 'Max Seal', slug: 'max-seal' },
  { name: 'FOMOS', slug: 'fomos' },
  { name: 'Codyson', slug: 'codyson' },
  { name: 'Kevin Peter', slug: 'kevin-peter' },
  { name: 'NewLife', slug: 'newlife' },
  { name: 'Tealth', slug: 'tealth' },
  { name: 'META', slug: 'meta' },
  { name: 'Castellini', slug: 'castellini' },
  { name: 'SUN', slug: 'sun' },
  { name: 'RAY FOP', slug: 'ray-fop' },
] as const;

interface P {
  name: string; brand: string; cat: string; price: number | null;
  featured?: boolean; model?: string; specs?: Record<string, string>;
}

const products: P[] = [
  // ===== توربین (15) =====
  { name: 'توربین مدل A', brand: 'goldent', cat: 'turbine', price: 7000000, model: 'A' },
  { name: 'توربین مدل B', brand: 'goldent', cat: 'turbine', price: 5300000, model: 'B' },
  { name: 'توربین سرایچی', brand: 'goldent', cat: 'turbine', price: 7100000 },
  { name: 'توربین نورنی', brand: 'goldent', cat: 'turbine', price: 7900000 },
  { name: 'توربین پشت‌باز (نور)', brand: 'goldent', cat: 'turbine', price: 18500000, featured: true },
  { name: 'توربین فایبر اپتیک 45 درجه', brand: 'goldent', cat: 'turbine', price: 10200000 },
  { name: 'توربین فایبر اپتیک 45 درجه (فالبیریبات)', brand: 'goldent', cat: 'turbine', price: null },
  { name: 'توربین مدل 207', brand: 'coxo', cat: 'turbine', price: 6900000, model: '207' },
  { name: 'توربین سرایچی 4', brand: 'coxo', cat: 'turbine', price: 8700000 },
  { name: 'توربین پشت‌باز (نور)', brand: 'coxo', cat: 'turbine', price: 13900000, featured: true },
  { name: 'توربین فایبر اپتیک 45 درجه', brand: 'coxo', cat: 'turbine', price: 13500000 },
  { name: 'توربین مدل HP33', brand: 'woodpecker', cat: 'turbine', price: 15500000, model: 'HP33' },
  { name: 'توربین سرایچی مد', brand: 'wj-medical', cat: 'turbine', price: 5900000 },
  { name: 'توربین سرایچی 4', brand: 'wj-medical', cat: 'turbine', price: 5900000 },
  { name: 'توربین نور', brand: 'wj-medical', cat: 'turbine', price: null },

  // ===== آنگل (16) =====
  { name: 'آنگل آهن‌گیر', brand: 'goldent', cat: 'angle', price: 5300000 },
  { name: 'آنگل پوش‌هانتا', brand: 'goldent', cat: 'angle', price: null },
  { name: 'آنگل پوش‌هانتا با داخلا', brand: 'goldent', cat: 'angle', price: 16000000 },
  { name: 'آنگل پوش‌هانتا روتور 64:1', brand: 'goldent', cat: 'angle', price: 27000000 },
  { name: 'آنگل پوش‌هانتا ایمپلنت 20:1', brand: 'goldent', cat: 'angle', price: 27000000 },
  { name: 'آنگل آندلایت 10:1', brand: 'goldent', cat: 'angle', price: 23900000 },
  { name: 'آنگل آهن‌گیر', brand: 'coxo', cat: 'angle', price: 5500000 },
  { name: 'آنگل پوش‌هانتا', brand: 'coxo', cat: 'angle', price: 9800000 },
  { name: 'آنگل پوش‌هانتا روتور', brand: 'coxo', cat: 'angle', price: 24900000 },
  { name: 'آنگل پوش‌هانتا ایمپلنت', brand: 'coxo', cat: 'angle', price: 24900000 },
  { name: 'آنگل آندلایت 10:1', brand: 'coxo', cat: 'angle', price: 23900000 },
  { name: 'آنگل پوش‌هانتا ردوق COXO', brand: 'coxo', cat: 'angle', price: 61000000 },
  { name: 'آنگل پوش‌هانتا ایمپلنت', brand: 'woodpecker', cat: 'angle', price: 44900000 },
  { name: 'آنگل پوش‌هانتا ردوقریمو پاتک', brand: 'woodpecker', cat: 'angle', price: 72900000 },
  { name: 'آنگل آهن‌گیر', brand: 'wj-medical', cat: 'angle', price: 5900000 },
  { name: 'آنگل پوش‌هانتا', brand: 'wj-medical', cat: 'angle', price: 5900000 },
  { name: 'آنگل پوش‌هانتا پاتک با داخلا', brand: 'wj-medical', cat: 'angle', price: 14900000 },
  { name: 'آنگل پوش‌هانتا ایمپلنت', brand: 'wj-medical', cat: 'angle', price: null },
  { name: 'آنگل پوش‌هانتا ردوقریمو', brand: 'wj-medical', cat: 'angle', price: null },

  // ===== موتور ایر (8) =====
  { name: 'موتور ایر سرایچی 2', brand: 'goldent', cat: 'air-motor', price: 8200000 },
  { name: 'موتور ایر سرایچی 4', brand: 'goldent', cat: 'air-motor', price: 8300000 },
  { name: 'موتور ایر سرایچی 2 با داخلا', brand: 'goldent', cat: 'air-motor', price: 13000000 },
  { name: 'آهن‌گیر مستقیم', brand: 'goldent', cat: 'air-motor', price: 5300000 },
  { name: 'آهن‌گیر مستقیم با داخلا', brand: 'goldent', cat: 'air-motor', price: 8000000 },
  { name: 'موتور ایر سرایچی 2', brand: 'coxo', cat: 'air-motor', price: 7600000 },
  { name: 'موتور ایر سرایچی 4', brand: 'coxo', cat: 'air-motor', price: 9400000 },
  { name: 'آهن‌گیر مستقیم', brand: 'coxo', cat: 'air-motor', price: 5900000 },
  { name: 'موتور ایر سرایچی مد', brand: 'wj-medical', cat: 'air-motor', price: null },
  { name: 'موتور ایر سرایچی 4', brand: 'wj-medical', cat: 'air-motor', price: 5900000 },
  { name: 'آهن‌گیر مستقیم', brand: 'wj-medical', cat: 'air-motor', price: 5900000 },

  // ===== کیورینگ لایت (25) =====
  { name: 'الایت کیور ILED PLUS', brand: 'woodpecker', cat: 'curing-light', price: 20900000, model: 'ILED PLUS' },
  { name: 'الایت کیور ILED II', brand: 'woodpecker', cat: 'curing-light', price: 28900000, model: 'ILED II' },
  { name: 'الایت کیور O light Plus', brand: 'woodpecker', cat: 'curing-light', price: 18800000 },
  { name: 'الایت کیور O light II', brand: 'woodpecker', cat: 'curing-light', price: 34800000 },
  { name: 'الایت کیور U light', brand: 'woodpecker', cat: 'curing-light', price: 49800000 },
  { name: 'الایت کیور DTE LUX E Plus', brand: 'woodpecker', cat: 'curing-light', price: 15900000 },
  { name: 'الایت کیور Xcure', brand: 'woodpecker', cat: 'curing-light', price: null },
  { name: 'الایت کیور D.luxe Plus', brand: 'diadent', cat: 'curing-light', price: 78500000, featured: true },
  { name: 'الایت کیور LED_H', brand: 'woodpecker', cat: 'curing-light', price: 16800000 },
  { name: 'الایت کیور LED_H ortho', brand: 'woodpecker', cat: 'curing-light', price: null },
  { name: 'الایت کیور LED.F با رادار بلچینگ', brand: 'woodpecker', cat: 'curing-light', price: 28800000 },
  { name: 'الایت کیور LED.F sim', brand: 'woodpecker', cat: 'curing-light', price: 21800000 },
  { name: 'الایت کیور LED.D', brand: 'woodpecker', cat: 'curing-light', price: 10900000 },
  { name: 'الایت کیور B Cure (دیاگ شیشیه)', brand: 'woodpecker', cat: 'curing-light', price: 31900000 },
  { name: 'الایت کیور DTE B Cure Plus (دیاگ فلیتز)', brand: 'woodpecker', cat: 'curing-light', price: 33900000 },
  { name: 'الایت کیور O star', brand: 'woodpecker', cat: 'curing-light', price: 75900000 },
  { name: 'الایت کیور O star pro', brand: 'woodpecker', cat: 'curing-light', price: 79900000 },
  { name: 'الایت کیور LED Q (داخلی نور)', brand: 'woodpecker', cat: 'curing-light', price: 8800000 },
  { name: 'الایت کیور Mini S', brand: 'woodpecker', cat: 'curing-light', price: 7200000 },
  { name: 'الایت کیور Curing Pen (دسته مهندسی)', brand: 'eighteeth', cat: 'curing-light', price: 24000000 },
  { name: 'الایت کیور Curing Pen--E', brand: 'eighteeth', cat: 'curing-light', price: null },
  { name: 'الایت کیور NANO (رادار مهندسی)', brand: 'coxo', cat: 'curing-light', price: 30500000 },
  { name: 'الایت کیور SWIFT', brand: 'coxo', cat: 'curing-light', price: 22150000 },
  { name: 'الایت کیور AI', brand: 'sd', cat: 'curing-light', price: 9900000 },
  { name: 'الایت کیور', brand: 'sd', cat: 'curing-light', price: null },

  // ===== اسکیلر (15) =====
  { name: 'اسکیلر ایر', brand: 'sd', cat: 'scaler', price: 6500000 },
  { name: 'دستگاه اسکیلر US UDSK', brand: 'woodpecker', cat: 'scaler', price: 28900000, model: 'UDSK' },
  { name: 'دستگاه اسکیلر US UDSK نور', brand: 'woodpecker', cat: 'scaler', price: 30900000 },
  { name: 'دستگاه اسکیلر US UDS_J2 Plus', brand: 'woodpecker', cat: 'scaler', price: null },
  { name: 'دستگاه اسکیلر US UDS_J2 Plus LED نور', brand: 'woodpecker', cat: 'scaler', price: null },
  { name: 'دستگاه اسکیلر US UDS J', brand: 'woodpecker', cat: 'scaler', price: null },
  { name: 'دستگاه اسکیلر US UDS_L Water Full option نور', brand: 'woodpecker', cat: 'scaler', price: null },
  { name: 'دستگاه اسکیلر US UDS_E LED Water نور', brand: 'woodpecker', cat: 'scaler', price: 42900000 },
  { name: 'دستگاه اسکیلر US U6 نور', brand: 'woodpecker', cat: 'scaler', price: 39900000, model: 'U6' },
  { name: 'دستگاه اسکیلر US U600 نور', brand: 'woodpecker', cat: 'scaler', price: 80200000, model: 'U600' },
  { name: 'دستگاه اسکیلر US DTE D600 نور', brand: 'woodpecker', cat: 'scaler', price: 69900000, model: 'D600' },
  { name: 'دستگاه اسکیلر US DTE S6 نور', brand: 'woodpecker', cat: 'scaler', price: null },
  { name: 'دستگاه اسکیلر US DTE D2 plus نور', brand: 'woodpecker', cat: 'scaler', price: 29900000 },
  { name: 'دستگاه اسکیلر US Eighteeth Ultra Mint نور', brand: 'eighteeth', cat: 'scaler', price: 34500000 },
  { name: 'دستگاه اسکیلر US SD Plus', brand: 'sd', cat: 'scaler', price: 16900000 },
  { name: 'دستگاه اسکیلر US LED بدون سیم', brand: 'sd', cat: 'scaler', price: 13900000 },

  // ===== بلیچینگ (2) =====
  { name: 'بلیچینگ بدون سیم US LED', brand: 'sd', cat: 'bleaching', price: 27900000 },
  { name: 'بلیچینگ بدون سیم US LED (مدل دوم)', brand: 'sd', cat: 'bleaching', price: 29900000 },

  // ===== فایل اندو (1) =====
  { name: 'تیک فاشاخ زااس CFR1', brand: 'goldent', cat: 'endo-files', price: 46900000, model: 'CFR1' },

  // ===== لوکیتور آپکس (1 standalone) =====
  { name: 'لوکیتور آپکس Dr Talal', brand: 'woodpecker', cat: 'apex-locator', price: 13900000 },

  // ===== موتور اندو + لوکیتور (13) =====
  { name: 'آپکس موتور C-Smart I Pilot', brand: 'coxo', cat: 'endo-motor-locator', price: null },
  { name: 'آپکس موتور C-Smart mini AP', brand: 'coxo', cat: 'endo-motor-locator', price: 83400000 },
  { name: 'آپکس موتور Econnect S', brand: 'eighteeth', cat: 'endo-motor-locator', price: 95000000 },
  { name: 'آپکس موتور Econnect S Plus', brand: 'eighteeth', cat: 'endo-motor-locator', price: null },
  { name: 'آپکس موتور Endo A plus نور', brand: 'marathon', cat: 'endo-motor-locator', price: null },
  { name: 'آپکس موتور Endo E plus نور', brand: 'marathon', cat: 'endo-motor-locator', price: null },
  { name: 'آپکس موتور DTE Moto Pex', brand: 'woodpecker', cat: 'endo-motor-locator', price: 89900000 },
  { name: 'آپکس موتور Endo Radar Pro', brand: 'woodpecker', cat: 'endo-motor-locator', price: 121900000, featured: true },
  { name: 'آپکس موتور MT 812 با التراسونیک', brand: 'woodpecker', cat: 'endo-motor-locator', price: 276000000 },
  { name: 'آپکس موتور Ai-Motor Black', brand: 'woodpecker', cat: 'endo-motor-locator', price: null },
  { name: 'آپکس موتور EndoMatic', brand: 'woodpecker', cat: 'endo-motor-locator', price: 98200000 },
  { name: 'آپکس موتور Endo Space', brand: 'woodpecker', cat: 'endo-motor-locator', price: 99500000 },
  { name: 'آپکس موتور Endo Smart Pro', brand: 'woodpecker', cat: 'endo-motor-locator', price: 135000000 },

  // ===== موتور اندو (15) =====
  { name: 'روتور اندو Black', brand: 'sd', cat: 'endo-motor', price: 19900000 },
  { name: 'روتور اندو', brand: 'sd', cat: 'endo-motor', price: null },
  { name: 'موتور اندو Endo Pace', brand: 'woodpecker', cat: 'endo-motor', price: 65900000 },
  { name: 'موتور اندو DTE Endo FREE', brand: 'woodpecker', cat: 'endo-motor', price: null },
  { name: 'موتور اندو Endo Gold', brand: 'woodpecker', cat: 'endo-motor', price: null },
  { name: 'موتور اندو Micro NX', brand: 'micro-nx', cat: 'endo-motor', price: 67900000 },
  { name: 'موتور اندو Endo A class نور', brand: 'marathon', cat: 'endo-motor', price: 90000000 },
  { name: 'موتور اندو Endo E class', brand: 'marathon', cat: 'endo-motor', price: null },
  { name: 'موتور اندو E-connect_Pro', brand: 'eighteeth', cat: 'endo-motor', price: null },
  { name: 'موتور اندو E-connect_SE', brand: 'eighteeth', cat: 'endo-motor', price: 44000000 },
  { name: 'موتور اندو E Value', brand: 'eighteeth', cat: 'endo-motor', price: null },
  { name: 'موتور اندو E-xtreme', brand: 'eighteeth', cat: 'endo-motor', price: null },
  { name: 'موتور اندو Endo Smart Gold', brand: 'woodpecker', cat: 'endo-motor', price: null },
  { name: 'موتور اندو Endo Smart', brand: 'woodpecker', cat: 'endo-motor', price: 69500000 },
  { name: 'موتور اندو Endo smart plus', brand: 'woodpecker', cat: 'endo-motor', price: 89500000 },

  // ===== لوکیتور آپکس (13) =====
  { name: 'لوکیتور آپکس DTE DPEX V', brand: 'woodpecker', cat: 'apex-locator', price: null },
  { name: 'لوکیتور آپکس Woodpex V', brand: 'woodpecker', cat: 'apex-locator', price: 30900000 },
  { name: 'لوکیتور آپکس Mini Pex', brand: 'woodpecker', cat: 'apex-locator', price: null },
  { name: 'لوکیتور آپکس Ai-Pex (دوار با کلیکور)', brand: 'woodpecker', cat: 'apex-locator', price: 76800000 },
  { name: 'لوکیتور آپکس E Pex Pro', brand: 'eighteeth', cat: 'apex-locator', price: null },
  { name: 'لوکیتور آپکس AirPex', brand: 'eighteeth', cat: 'apex-locator', price: null },
  { name: 'لوکیتور آپکس Find Pex', brand: 'eighteeth', cat: 'apex-locator', price: null },
  { name: 'لوکیتور آپکس Woodpex X', brand: 'woodpecker', cat: 'apex-locator', price: null },
  { name: 'لوکیتور آپکس Woodpex X MHN', brand: 'woodpecker', cat: 'apex-locator', price: null },
  { name: 'لوکیتور آپکس DPEX X', brand: 'dte', cat: 'apex-locator', price: null },
  { name: 'لوکیتور آپکس DPEX X MHN', brand: 'dte', cat: 'apex-locator', price: null },
  { name: 'لوکیتور آپکس Dempex', brand: 'dte', cat: 'apex-locator', price: null },
  { name: 'لوکیتور آپکس EQ-PEX', brand: 'meta', cat: 'apex-locator', price: null },

  // ===== اکتیویتور و اریگیشن (7) =====
  { name: 'اکتیویتور Ultra Smart', brand: 'coxo', cat: 'irrigation-activator', price: null },
  { name: 'اکتیویتور Ultra Smart Ai', brand: 'coxo', cat: 'irrigation-activator', price: null },
  { name: 'اکتیویتور Endo 1', brand: 'woodpecker', cat: 'irrigation-activator', price: null },
  { name: 'اکتیویتور Endo 3', brand: 'woodpecker', cat: 'irrigation-activator', price: null },
  { name: 'اکتیویتور Ultra X با التراسونیک', brand: 'eighteeth', cat: 'irrigation-activator', price: null },
  { name: 'اکتیویتور SurfyOne با سونیک', brand: 'eighteeth', cat: 'irrigation-activator', price: 30000000 },
  { name: 'اکتیویتور Endo Ultra Activator', brand: 'woodpecker', cat: 'irrigation-activator', price: null },

  // ===== ابتریشن (13) =====
  { name: 'ابتریشن C-Fill Vertical (فیل و پک)', brand: 'coxo', cat: 'obturation', price: 111200000, featured: true },
  { name: 'ابتریشن Duo-GUN + Duo-PEN', brand: 'diadent', cat: 'obturation', price: 139000000 },
  { name: 'ابتریشن Duo-GUN Fill', brand: 'diadent', cat: 'obturation', price: 83500000 },
  { name: 'ابتریشن Duo-PEN pack (گوتاکاتوگ)', brand: 'diadent', cat: 'obturation', price: 57500000 },
  { name: 'ابتریشن Fi-E Fill', brand: 'woodpecker', cat: 'obturation', price: 84900000 },
  { name: 'ابتریشن Fi-G Fill', brand: 'woodpecker', cat: 'obturation', price: 86800000 },
  { name: 'ابتریشن Fi-P Pack (گوتاکاتوگ)', brand: 'woodpecker', cat: 'obturation', price: 59900000 },
  { name: 'ابتریشن Fi-E Fill', brand: 'dte', cat: 'obturation', price: 84900000 },
  { name: 'ابتریشن Fi-P Pack (گوتاکاتوگ)', brand: 'dte', cat: 'obturation', price: 59900000 },
  { name: 'ابتریشن Fast Fill', brand: 'eighteeth', cat: 'obturation', price: 75000000 },
  { name: 'ابتریشن Fast Pack (گوتاکاتوگ)', brand: 'eighteeth', cat: 'obturation', price: 55000000 },
  { name: 'ابتریشن Space Fill', brand: 'eighteeth', cat: 'obturation', price: 82500000 },
  { name: 'ابتریشن Space Pack (گوتاکاتوگ)', brand: 'eighteeth', cat: 'obturation', price: 58500000 },

  // ===== گوتا پرچا (9) =====
  { name: 'گوتاکاتوگ Pack Type Mini C Fill', brand: 'coxo', cat: 'gutta-percha', price: null },
  { name: 'گوتاکاتوگ بابلس جعبه‌دات', brand: 'coxo', cat: 'gutta-percha', price: 10500000 },
  { name: 'گوتاکاتوگ بابلس تک لندنت جعبه‌دات', brand: 'coxo', cat: 'gutta-percha', price: 8500000 },
  { name: 'گوتاکاتوگ بابلس دو لندنت جعبه‌دات', brand: 'coxo', cat: 'gutta-percha', price: 9500000 },
  { name: 'گوتاکاتوگ Duo-PEN pack', brand: 'diadent', cat: 'gutta-percha', price: 57500000 },
  { name: 'گوتاکاتوگ Fi-P Pack', brand: 'woodpecker', cat: 'gutta-percha', price: 59900000 },
  { name: 'گوتاکاتوگ Fi-P Pack', brand: 'dte', cat: 'gutta-percha', price: 59900000 },
  { name: 'گوتاکاتوگ Fast Pack', brand: 'eighteeth', cat: 'gutta-percha', price: 55000000 },
  { name: 'گوتاکاتوگ Space Pack', brand: 'eighteeth', cat: 'gutta-percha', price: 55000000 },

  // ===== آمالگاماتور (12) =====
  { name: 'آمالگاماتور Dentalium-D (تک ملتور)', brand: 'danville', cat: 'amalgamator', price: 12700000, model: 'Dentalium-D' },
  { name: 'آمالگاماتور Dentalium-D Plus (دو ملتور)', brand: 'danville', cat: 'amalgamator', price: 23900000, model: 'Dentalium-D Plus' },
  { name: 'آمالگاماتور Dentalium-D TURBO-HL', brand: 'danville', cat: 'amalgamator', price: 15200000 },
  { name: 'آمالگاماتور Dentalium-E نقاله', brand: 'danville', cat: 'amalgamator', price: 11200000, model: 'Dentalium-E' },
  { name: 'آمالگاماتور Dentia-2D دوکود', brand: 'danville', cat: 'amalgamator', price: 49500000 },
  { name: 'آمالگاماتور Dentia-3D دوپودی', brand: 'danville', cat: 'amalgamator', price: 40400000 },
  { name: 'آمالگاماتور نقاله', brand: 'woodpecker', cat: 'amalgamator', price: null },
  { name: 'آمالگاماتور', brand: 'goldent', cat: 'amalgamator', price: 19900000 },
  { name: 'آمالگاماتور متغیر ملتور', brand: 'sd', cat: 'amalgamator', price: null },
  { name: 'آمالگاماتور نقاله آنالوگ M2000', brand: 'danville', cat: 'amalgamator', price: null },
  { name: 'آمالگاماتور پیکسل M4000', brand: 'danville', cat: 'amalgamator', price: null },
  { name: 'آمالگاماتور UltraMix', brand: 'danville', cat: 'amalgamator', price: 69900000 },

  // ===== پولیش (2) =====
  { name: 'دستگاه آپکو با بندست آبی', brand: 'sd', cat: 'polish', price: 26900000 },
  { name: 'دستگاه آپکو با بندست ABS', brand: 'sd', cat: 'polish', price: 26400000 },

  // ===== سوند و فیس‌باو (13) =====
  { name: 'لول 3.5 (320-420mm)', brand: 'sd', cat: 'pluggers-facebow', price: 14900000 },
  { name: 'لول 2.5 (420-620mm)', brand: 'sd', cat: 'pluggers-facebow', price: 14900000, model: 'SD620' },
  { name: 'پولیش حرط Dr Kim', brand: 'sd', cat: 'pluggers-facebow', price: 24900000 },
  { name: 'پوش‌هانتا پولیشر رزبری', brand: 'coxo', cat: 'pluggers-facebow', price: 14000000 },
  { name: 'پوش‌هانتا پولیشر کدوک', brand: 'coxo', cat: 'pluggers-facebow', price: 12000000 },
  { name: 'شیپ پولیشر رزبری', brand: 'coxo', cat: 'pluggers-facebow', price: 12000000 },
  { name: 'شیپ پولیشر کدوک', brand: 'coxo', cat: 'pluggers-facebow', price: 10000000 },
  { name: 'تریتورد شیپ پولیشر رزبری بدون پوش', brand: 'coxo', cat: 'pluggers-facebow', price: 5000000 },
  { name: 'تریتورد شیپ پولیشر کدوک بدون پوش', brand: 'coxo', cat: 'pluggers-facebow', price: 3000000 },
  { name: 'تریتورد شیپ پولیشر رزبری', brand: 'coxo', cat: 'pluggers-facebow', price: 3500000 },
  { name: 'تریتورد شیپ پولیشر کدوک', brand: 'coxo', cat: 'pluggers-facebow', price: 2500000 },
  { name: 'پولیشر مینای داماد', brand: 'coxo', cat: 'pluggers-facebow', price: 7000000 },
  { name: 'گانگ پولیشر', brand: 'coxo', cat: 'pluggers-facebow', price: 5000000 },

  // ===== ایر ابریشن (5) =====
  { name: 'سندبلستر C-A1 Air Abrasion', brand: 'coxo', cat: 'air-abrasion', price: null },
  { name: 'سندبلستر C-A1', brand: 'goldent', cat: 'air-abrasion', price: 25900000 },
  { name: 'مایکرو اچر MicroEtcher IIA', brand: 'danville', cat: 'air-abrasion', price: null },
  { name: 'آیریال فلو', brand: 'sd', cat: 'air-abrasion', price: null },
  { name: 'آیریال فلو AP-P', brand: 'woodpecker', cat: 'air-abrasion', price: 48900000 },
  { name: 'پودر آیریال فلو', brand: 'woodpecker', cat: 'air-abrasion', price: 2650000 },

  // ===== التراسونیک کلینر (6) =====
  { name: 'التراسونیک کلینر 1.5 لیتر', brand: 'coxo', cat: 'ultrasonic-cleaner', price: 22900000 },
  { name: 'التراسونیک کلینر 2.5 لیتر (دو شلف)', brand: 'coxo', cat: 'ultrasonic-cleaner', price: 35900000 },
  { name: 'التراسونیک کلینر CD4820', brand: 'codyson', cat: 'ultrasonic-cleaner', price: 27900000 },
  { name: 'التراسونیک کلینر CD4830', brand: 'codyson', cat: 'ultrasonic-cleaner', price: 39900000 },
  { name: 'التراسونیک کلینر CD4831 جعبه‌دات', brand: 'codyson', cat: 'ultrasonic-cleaner', price: 49900000 },
  { name: 'التراسونیک کلینر CD4860', brand: 'codyson', cat: 'ultrasonic-cleaner', price: 85900000 },

  // ===== تاج‌ویز (4) =====
  { name: 'گناتواستات MD-D (21×29)', brand: 'coxo', cat: 'crown-bridge', price: 11200000 },
  { name: 'گناتواستات PG (39×40)', brand: 'coxo', cat: 'crown-bridge', price: 11200000 },
  { name: 'گناتواستات PG-D (39×40) با رومتر', brand: 'coxo', cat: 'crown-bridge', price: 12200000 },
  { name: 'گناتواستات PG-D-Dual (39×40) رومتر دوکنتور', brand: 'coxo', cat: 'crown-bridge', price: 13200000 },

  // ===== میکروموتور الکتریکی (4) =====
  { name: 'میکروموتور Star Pen', brand: 'woodpecker', cat: 'electric-micromotor', price: 57600000, featured: true },
  { name: 'میکروموتور Super Pen (برش بلاس)', brand: 'woodpecker', cat: 'electric-micromotor', price: 57100000 },
  { name: 'میکروموتور Geni Pro', brand: 'goldent', cat: 'electric-micromotor', price: 54900000 },
  { name: 'میکروموتور', brand: 'sd', cat: 'electric-micromotor', price: 19900000 },

  // ===== میکروموتور لابراتوار (4) =====
  { name: 'میکروموتور لابراتوار C-Puma Master (5 هد)', brand: 'coxo', cat: 'lab-micromotor', price: null },
  { name: 'میکروموتور لابراتوار Motor Turbo', brand: 'eighteeth', cat: 'lab-micromotor', price: 127000000, featured: true },
  { name: 'میکروموتور لابراتوار MT3', brand: 'woodpecker', cat: 'lab-micromotor', price: 195900000 },
  { name: 'میکروموتور لابراتوار M2 Pro (ورودی نور)', brand: 'woodpecker', cat: 'lab-micromotor', price: 169900000 },

  // ===== موتور جراحی (14) =====
  { name: 'موتور جراحی Motor Surg', brand: 'eighteeth', cat: 'surgical-motor', price: 235000000 },
  { name: 'موتور جراحی C-sailor pro', brand: 'coxo', cat: 'surgical-motor', price: null },
  { name: 'موتور جراحی Micro NX', brand: 'micro-nx', cat: 'surgical-motor', price: 274900000 },
  { name: 'موتور جراحی EM-3', brand: 'tealth', cat: 'surgical-motor', price: null },
  { name: 'موتور جراحی C-sailor Pro', brand: 'goldent', cat: 'surgical-motor', price: 179900000 },
  { name: 'موتور جراحی Implanter (میکروموتور روتاری)', brand: 'woodpecker', cat: 'surgical-motor', price: 255000000 },
  { name: 'موتور جراحی Implanter (سوسئوس)', brand: 'woodpecker', cat: 'surgical-motor', price: 330000000 },
  { name: 'موتور جراحی Implant air', brand: 'woodpecker', cat: 'surgical-motor', price: 245900000 },
  { name: 'موتور جراحی DTE Implant air', brand: 'woodpecker', cat: 'surgical-motor', price: 285900000 },
  { name: 'موتور جراحی DRIVE X', brand: 'woodpecker', cat: 'surgical-motor', price: 235000000 },
  { name: 'موتور جراحی KI-20 نور', brand: 'marathon', cat: 'surgical-motor', price: 270000000 },
  { name: 'موتور جراحی KI-20 نور (حفص شمین)', brand: 'marathon', cat: 'surgical-motor', price: 295000000 },
  { name: 'موتور جراحی AEU 1000 (اسپتیکو)', brand: 'aseptico', cat: 'surgical-motor', price: 230000000 },
  { name: 'موتور جراحی SurgicHero', brand: 'tech-win', cat: 'surgical-motor', price: 231000000 },

  // ===== موتور پروتزی و کستینگ (15) =====
  { name: 'میکروموتور پروتزی Mighty', brand: 'marathon', cat: 'prosthetic-casting-motor', price: null },
  { name: 'میکروموتور پروتزی champion', brand: 'marathon', cat: 'prosthetic-casting-motor', price: 24000000 },
  { name: 'میکروموتور پروتزی scort 2', brand: 'marathon', cat: 'prosthetic-casting-motor', price: null },
  { name: 'میکروموتور پروتزی 201N', brand: 'micro-nx', cat: 'prosthetic-casting-motor', price: 20900000 },
  { name: 'میکروموتور پروتزی 300B', brand: 'micro-nx', cat: 'prosthetic-casting-motor', price: 21900000 },
  { name: 'میکروموتور پروتزی 300S', brand: 'micro-nx', cat: 'prosthetic-casting-motor', price: null },
  { name: 'میکروموتور کستینگ JD200', brand: 'coxo', cat: 'prosthetic-casting-motor', price: 9100000 },
  { name: 'میکروموتور کستینگ Mighty', brand: 'marathon', cat: 'prosthetic-casting-motor', price: null },
  { name: 'میکروموتور کستینگ champion', brand: 'marathon', cat: 'prosthetic-casting-motor', price: 24000000 },
  { name: 'میکروموتور کستینگ K35 Digital', brand: 'marathon', cat: 'prosthetic-casting-motor', price: null },
  { name: 'میکروموتور کستینگ scort 2', brand: 'marathon', cat: 'prosthetic-casting-motor', price: null },
  { name: 'میکروموتور کستینگ M1 (شارژ)', brand: 'micro-nx', cat: 'prosthetic-casting-motor', price: 36200000 },
  { name: 'میکروموتور کستینگ 201N', brand: 'micro-nx', cat: 'prosthetic-casting-motor', price: 25500000 },
  { name: 'میکروموتور کستینگ 300B', brand: 'micro-nx', cat: 'prosthetic-casting-motor', price: 27500000 },
  { name: 'میکروموتور کستینگ 300S', brand: 'micro-nx', cat: 'prosthetic-casting-motor', price: null },

  // ===== پیزوسرجری (6) =====
  { name: 'پیزوسرجری AR-70 آریا', brand: 'coxo', cat: 'piezosurgery', price: 38500000 },
  { name: 'پیزوسرجری KASAN MASKAN', brand: 'saman', cat: 'piezosurgery', price: 46000000 },
  { name: 'پیزوسرجری الایدیو US-ll', brand: 'coxo', cat: 'piezosurgery', price: null },
  { name: 'پیزوسرجری Surgic Touch', brand: 'coxo', cat: 'piezosurgery', price: 569900000 },
  { name: 'پیزوسرجری US-ll Eco', brand: 'coxo', cat: 'piezosurgery', price: 398000000 },
  { name: 'پیزوسرجری DTE DS-ll', brand: 'dte', cat: 'piezosurgery', price: 548700000 },

  // ===== ساکشن (11) =====
  { name: 'ساکشن STS ریا (گاز)', brand: 'sts', cat: 'suction', price: 43500000 },
  { name: 'ساکشن STS خارچ (گاز)', brand: 'sts', cat: 'suction', price: 48500000 },
  { name: 'ساکشن STS خارچ New Face', brand: 'sts', cat: 'suction', price: 43500000 },
  { name: 'ساکشن STS Mini', brand: 'sts', cat: 'suction', price: 42500000 },
  { name: 'ساکشن 4U', brand: 'sts', cat: 'suction', price: null },
  { name: 'ساکشن SAMAN', brand: 'saman', cat: 'suction', price: 44000000 },
  { name: 'ساکشن Senator', brand: 'senator', cat: 'suction', price: 45000000 },
  { name: 'ساکشن پرتوک YUWELL (باتری)', brand: 'yuwell', cat: 'suction', price: 56000000 },
  { name: 'ساکشن پرتوک YUWELL (دیجیتال)', brand: 'yuwell', cat: 'suction', price: null },
  { name: 'ساکشن بالنی YUWELL (باتری)', brand: 'yuwell', cat: 'suction', price: 62000000 },
  { name: 'ساکشن مرکزی 2 لیوان Corpus Vac', brand: 'coxo', cat: 'suction', price: null },

  // ===== کمپرسور (4) =====
  { name: 'کمپرسور 50 ملتور با پنل شلخت', brand: 'sd', cat: 'compressor', price: 28900000 },
  { name: 'کمپرسور 80 ملتور دو با پنل شلخت', brand: 'sd', cat: 'compressor', price: 46900000 },
  { name: 'کمپرسور 100 ملتور دو با پنل شلخت', brand: 'sd', cat: 'compressor', price: 48900000 },
  { name: 'کمپرسور 150 ملتور دو با پنل شلخت', brand: 'sd', cat: 'compressor', price: 66500000 },

  // ===== سنسور RVG (13) =====
  { name: 'سنسور I-Sensor مد 1 (20×30mm)', brand: 'woodpecker', cat: 'rvg-sensor', price: 130900000, featured: true },
  { name: 'سنسور i-Sensor مد 1.5 (24×33mm)', brand: 'woodpecker', cat: 'rvg-sensor', price: 135900000, featured: true },
  { name: 'سنسور I-Sensor مد 2 (26×36mm)', brand: 'woodpecker', cat: 'rvg-sensor', price: null },
  { name: 'سنسور One T1', brand: 'owandy', cat: 'rvg-sensor', price: null },
  { name: 'سنسور Opteo T1', brand: 'owandy', cat: 'rvg-sensor', price: null },
  { name: 'سنسور Opteo T2', brand: 'owandy', cat: 'rvg-sensor', price: null },
  { name: 'سنسور NANOPIX 1', brand: 'eighteeth', cat: 'rvg-sensor', price: 120000000 },
  { name: 'سنسور NANOPIX 1.3', brand: 'eighteeth', cat: 'rvg-sensor', price: null },
  { name: 'سنسور NANOPIX 1.5', brand: 'eighteeth', cat: 'rvg-sensor', price: 129000000 },
  { name: 'سنسور NANOPIX 2', brand: 'eighteeth', cat: 'rvg-sensor', price: null },
  { name: 'سنسور REMEDI مد 1', brand: 'coxo', cat: 'rvg-sensor', price: null },
  { name: 'سنسور REMEDI مد 2', brand: 'coxo', cat: 'rvg-sensor', price: null },
  { name: 'سنسور هوله (نگرداه)', brand: 'sd', cat: 'rvg-sensor', price: 5900000 },

  // ===== فسفر پلیت (5) =====
  { name: 'فسفر پلیت Scan X EDGE', brand: 'danville', cat: 'phosphor-plate', price: 430000000 },
  { name: 'فسفر پلیت CR2', brand: 'owandy', cat: 'phosphor-plate', price: 787000000 },
  { name: 'فسفر پلیت FreeScan', brand: 'woodpecker', cat: 'phosphor-plate', price: 429000000 },
  { name: 'فسفر پلیت I Scan', brand: 'woodpecker', cat: 'phosphor-plate', price: null },
  { name: 'فسفر پلیت هوله و پلت', brand: 'coxo', cat: 'phosphor-plate', price: null },

  // ===== CBCT (3) =====
  { name: 'اسکنر CBCT Smile 2', brand: 'kevin-peter', cat: 'cbct', price: 949000000, featured: true },
  { name: 'اسکنر CBCT Owandy IOS', brand: 'owandy', cat: 'cbct', price: 1350000000, featured: true },
  { name: 'اسکنر CBCT Owandy IOS Wireless', brand: 'owandy', cat: 'cbct', price: null },

  // ===== اتوکلاو و استریلایزر (2) =====
  { name: 'اتوکلاو Dentex', brand: 'coxo', cat: 'autoclave-sterilizer', price: null },
  { name: 'اتوکلاو d-box جعبه‌دات', brand: 'coxo', cat: 'autoclave-sterilizer', price: 10200000 },

  // ===== رادیوگرافی (15) =====
  { name: 'رادیوگرافی پرتفلی فیرشک (دیواری)', brand: 'coxo', cat: 'radiography', price: 215000000 },
  { name: 'رادیوگرافی پرتفلی فیرشک (سقفی)', brand: 'coxo', cat: 'radiography', price: 209900000 },
  { name: 'رادیوگرافی Best-X-DC (دیواری)', brand: 'newlife', cat: 'radiography', price: null },
  { name: 'رادیوگرافی Best-X-DC دیواری', brand: 'newlife', cat: 'radiography', price: null },
  { name: 'رادیوگرافی آیاراد فیدالی (دیواری)', brand: 'coxo', cat: 'radiography', price: null },
  { name: 'رادیوگرافی Owandy-RX DC دیواری', brand: 'owandy', cat: 'radiography', price: 498000000 },
  { name: 'رادیوگرافی Owandy-RX DC Mobile', brand: 'owandy', cat: 'radiography', price: 538000000 },
  { name: 'رادیوگرافی آیلگال دیواری (سقف)', brand: 'coxo', cat: 'radiography', price: 215000000 },
  { name: 'رادیوگرافی آیلگال پرتابل (سقف)', brand: 'coxo', cat: 'radiography', price: 220000000 },
  { name: 'رادیوگرافی پورتابل Mini Ray', brand: 'woodpecker', cat: 'radiography', price: 185900000 },
  { name: 'رادیوگرافی پورتابل DTE Mini Ray', brand: 'woodpecker', cat: 'radiography', price: null },
  { name: 'رادیوگرافی پورتابل Smart Ray', brand: 'woodpecker', cat: 'radiography', price: 219000000 },
  { name: 'رادیوگرافی پورتابل Hyper Light', brand: 'eighteeth', cat: 'radiography', price: 185000000 },
  { name: 'رادیوگرافی پورتابل PROX', brand: 'micro-nx', cat: 'radiography', price: 530000000 },
  { name: 'رادیوگرافی پورتابل Owandy-RX Portable', brand: 'owandy', cat: 'radiography', price: null },

  // ===== اتوکلاو کلاس B (32) =====
  { name: 'اتوکلاو B Euronda 24 لیتری', brand: 'euronda', cat: 'autoclave-b', price: 622000000 },
  { name: 'اتوکلاو B Euronda 24 لیتری MED', brand: 'euronda', cat: 'autoclave-b', price: null },
  { name: 'اتوکلاو B تکنیکو 18 لیتری', brand: 'coxo', cat: 'autoclave-b', price: null },
  { name: 'اتوکلاو B تکنیکو 24 لیتری', brand: 'coxo', cat: 'autoclave-b', price: null },
  { name: 'اتوکلاو B Castellini 17 لیتری', brand: 'castellini', cat: 'autoclave-b', price: null },
  { name: 'اتوکلاو B Castellini 22 لیتری', brand: 'castellini', cat: 'autoclave-b', price: null },
  { name: 'اتوکلاو B Osono 18 لیتری', brand: 'coxo', cat: 'autoclave-b', price: 340000000 },
  { name: 'اتوکلاو B Osono 23 لیتری', brand: 'coxo', cat: 'autoclave-b', price: 360000000 },
  { name: 'اتوکلاو B Osono 23 لیتری plus', brand: 'coxo', cat: 'autoclave-b', price: 365000000 },
  { name: 'اتوکلاو B Atrico 22 لیتری رامبت', brand: 'atrico', cat: 'autoclave-b', price: 420000000 },
  { name: 'اتوکلاو B Avico 18 لیتری Osuo', brand: 'avico', cat: 'autoclave-b', price: 410000000 },
  { name: 'اتوکلاو B Avico 23 لیتری Osuo', brand: 'avico', cat: 'autoclave-b', price: 420000000 },
  { name: 'اتوکلاو B Avico 18 لیتری Busbo', brand: 'avico', cat: 'autoclave-b', price: 430000000 },
  { name: 'اتوکلاو B Avico 23 لیتری Busbo', brand: 'avico', cat: 'autoclave-b', price: 440000000 },
  { name: 'اتوکلاو B Avico 18 لیتری Matise', brand: 'avico', cat: 'autoclave-b', price: 440000000 },
  { name: 'اتوکلاو B Avico 22 لیتری Matise', brand: 'avico', cat: 'autoclave-b', price: 450000000 },
  { name: 'اتوکلاو B کوبک 15 لیتری', brand: 'coxo', cat: 'autoclave-b', price: 500000000 },
  { name: 'اتوکلاو B کوبک 18 لیتری', brand: 'coxo', cat: 'autoclave-b', price: 510000000 },
  { name: 'اتوکلاو B کوبک 22 لیتری', brand: 'coxo', cat: 'autoclave-b', price: 520000000 },
  { name: 'اتوکلاو B کوبک 25 لیتری', brand: 'coxo', cat: 'autoclave-b', price: 530000000 },
  { name: 'اتوکلاو B PICO Cubic 18 لیتری', brand: 'coxo', cat: 'autoclave-b', price: 335000000 },
  { name: 'اتوکلاو B PICO Cubic 18 لیتری (پرینتر)', brand: 'coxo', cat: 'autoclave-b', price: 350000000 },
  { name: 'اتوکلاو B PICO Cubic 23 لیتری', brand: 'coxo', cat: 'autoclave-b', price: 340000000 },
  { name: 'اتوکلاو B PICO Cubic 23 لیتری (پرینتر)', brand: 'coxo', cat: 'autoclave-b', price: 355000000 },
  { name: 'اتوکلاو B PICO Cubic 30 لیتری', brand: 'coxo', cat: 'autoclave-b', price: 350000000 },
  { name: 'اتوکلاو B PICO Cubic 30 لیتری (پرینتر)', brand: 'coxo', cat: 'autoclave-b', price: 365000000 },
  { name: 'اتوکلاو B PICO Cylinder 18 لیتری', brand: 'coxo', cat: 'autoclave-b', price: 255000000 },
  { name: 'اتوکلاو B PICO Cylinder 18 لیتری (پرینتر)', brand: 'coxo', cat: 'autoclave-b', price: 270000000 },
  { name: 'اتوکلاو B PICO Cylinder 23 لیتری', brand: 'coxo', cat: 'autoclave-b', price: 260000000 },
  { name: 'اتوکلاو B PICO Cylinder 23 لیتری (پرینتر)', brand: 'coxo', cat: 'autoclave-b', price: 275000000 },
  { name: 'اتوکلاو B PICO Cylinder 30 لیتری', brand: 'coxo', cat: 'autoclave-b', price: 280000000 },
  { name: 'اتوکلاو B PICO Cylinder 30 لیتری (پرینتر)', brand: 'coxo', cat: 'autoclave-b', price: 295000000 },

  // ===== چراغ یونیت (26) =====
  { name: 'چراغ یونیت Neweight S500', brand: 'sun', cat: 'unit-light', price: 449900000 },
  { name: 'چراغ یونیت ZEMER آیینه LED', brand: 'zemer', cat: 'unit-light', price: 720000000 },
  { name: 'چراغ یونیت ZEMER بولب LED', brand: 'zemer', cat: 'unit-light', price: 820000000 },
  { name: 'چراغ یونیت Karen 505 آیینه LED', brand: 'karen', cat: 'unit-light', price: 415000000 },
  { name: 'چراغ یونیت Karen 505 بولب LED', brand: 'karen', cat: 'unit-light', price: 500000000 },
  { name: 'چراغ یونیت Karen 509 آیینه LED بغل‌کام', brand: 'karen', cat: 'unit-light', price: 435000000 },
  { name: 'چراغ یونیت Karen 509 بولب LED بغل‌کام', brand: 'karen', cat: 'unit-light', price: 500000000 },
  { name: 'چراغ یونیت Karen 609 آیینه LED دیتن', brand: 'karen', cat: 'unit-light', price: 480000000 },
  { name: 'چراغ یونیت Karen 609 بولب LED دیتن', brand: 'karen', cat: 'unit-light', price: 500000000 },
  { name: 'چراغ یونیت Karen 709 بولب LED', brand: 'karen', cat: 'unit-light', price: null },
  { name: 'چراغ یونیت پاراز فرینوس SU', brand: 'coxo', cat: 'unit-light', price: null },
  { name: 'چراغ یونیت پاراز فرینوس SD', brand: 'sd', cat: 'unit-light', price: null },
  { name: 'چراغ یونیت پالیز فابریک L24 آیینه', brand: 'coxo', cat: 'unit-light', price: 429000000 },
  { name: 'چراغ یونیت پالیز فابریک L24 بولب', brand: 'coxo', cat: 'unit-light', price: 499900000 },
  { name: 'چراغ یونیت فابریک H24 آیینه', brand: 'coxo', cat: 'unit-light', price: 449900000 },
  { name: 'چراغ یونیت فابریک H24 بولب', brand: 'coxo', cat: 'unit-light', price: 429000000 },
  { name: 'چراغ یونیت پالس اند K24', brand: 'faraz', cat: 'unit-light', price: 434500000 },
  { name: 'چراغ یونیت اند R/RB', brand: 'faraz', cat: 'unit-light', price: 412500000 },
  { name: 'چراغ یونیت 8000S', brand: 'faraz', cat: 'unit-light', price: 451000000 },
  { name: 'چراغ یونیت صدف', brand: 'faraz', cat: 'unit-light', price: 467500000 },
  { name: 'چراغ یونیت مسکان', brand: 'faraz', cat: 'unit-light', price: 489500000 },
  { name: 'چراغ یونیت شلخت پالس', brand: 'faraz', cat: 'unit-light', price: 533500000 },
  { name: 'چراغ یونیت سروش', brand: 'faraz', cat: 'unit-light', price: 533500000 },
  { name: 'چراغ یونیت سیلان', brand: 'faraz', cat: 'unit-light', price: 643500000 },
  { name: 'چراغ یونیت 5 پنلتی', brand: 'faraz', cat: 'unit-light', price: 253000000 },

  // ===== یونیت دندانپزشکی (14) =====
  { name: 'یونیت دندانپزشکی 3006C (آیینه)', brand: 'dentus', cat: 'dental-unit', price: 1100000000 },
  { name: 'یونیت دندانپزشکی 3006CF (آیینه Full Option)', brand: 'dentus', cat: 'dental-unit', price: 1150000000 },
  { name: 'یونیت دندانپزشکی 3006R (بولب)', brand: 'dentus', cat: 'dental-unit', price: 1150000000 },
  { name: 'یونیت دندانپزشکی 3006RF (بولب Full Option)', brand: 'dentus', cat: 'dental-unit', price: 1200000000 },
  { name: 'یونیت دندانپزشکی 3006CHC (آتالف)', brand: 'dentus', cat: 'dental-unit', price: 1102000000 },
  { name: 'یونیت دندانپزشکی 3006CHR (آتالف)', brand: 'dentus', cat: 'dental-unit', price: 1152000000 },
  { name: 'یونیت دندانپزشکی 3006ORTHO (ارتودنسی)', brand: 'dentus', cat: 'dental-unit', price: 871200000 },
  { name: 'یونیت دندانپزشکی 3006T5', brand: 'dentus', cat: 'dental-unit', price: 750000000 },
  { name: 'یونیت دندانپزشکی نیمه MS 600 E', brand: 'dentus', cat: 'dental-unit', price: 148000000 },
  { name: 'یونیت دندانپزشکی نیمه MS 300 C', brand: 'dentus', cat: 'dental-unit', price: 99000000 },
  { name: 'روتور یونیت 2 چراغ', brand: 'coxo', cat: 'dental-unit', price: 19500000 },
  { name: 'روتور یونیت 3 چراغ', brand: 'coxo', cat: 'dental-unit', price: 26500000 },
  { name: 'یونیت نیمه چمنی', brand: 'coxo', cat: 'dental-unit', price: 100000000 },
  { name: 'تربات رومیز مهن', brand: 'coxo', cat: 'dental-unit', price: 10500000 },

  // ===== misc from SD brand =====
  { name: 'تورکارد رو', brand: 'sd', cat: 'crown-bridge', price: 49900000 },
  { name: 'Ortho Prophy X (سرایچی دستبند)', brand: 'sd', cat: 'polish', price: 39900000 },
  { name: 'ست آچار پمیلانت', brand: 'sd', cat: 'surgical-motor', price: 6900000 },
  { name: 'مانیتورینگ و نتورینگ wifi', brand: 'sd', cat: 'surgical-motor', price: 59900000 },
  { name: 'فلات شیلط حرط بلخ', brand: 'sd', cat: 'ultrasonic-cleaner', price: 13900000 },
  { name: 'کیت فلکروس کارگاهی', brand: 'sd', cat: 'scaler', price: 9900000 },
  { name: 'هد الایت کیور', brand: 'sd', cat: 'curing-light', price: 8500000 },
  { name: 'دستگاه تزریق', brand: 'sd', cat: 'electric-micromotor', price: 49900000 },
  { name: 'دروبنیکسیم (کمپکت اندو)', brand: 'sd', cat: 'endo-motor', price: null },
  { name: 'پولیشر پاراوران', brand: 'coxo', cat: 'pluggers-facebow', price: 23000000 },
  { name: 'دستگاه آپکو بندست آبی (دوم)', brand: 'sd', cat: 'crown-bridge', price: 29900000 },
];

function slugify(name: string, brand: string): string {
  const clean = name
    .replace(/[\u0600-\u06FF]/g, '') // remove persian chars
    .replace(/[^a-zA-Z0-9\s-]/g, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');
  return `${brand}-${clean || 'product'}`.slice(0, 200);
}

async function main() {
  console.log('🌱 Seeding database...\n');

  // Clear and recreate with raw SQL for speed
  await db.$executeRawUnsafe('PRAGMA foreign_keys = OFF');
  await db.$executeRawUnsafe('DELETE FROM Product');
  await db.$executeRawUnsafe('DELETE FROM Brand');
  await db.$executeRawUnsafe('DELETE FROM Category');

  // === Categories ===
  console.log('📁 Creating categories...');
  const parentsOrdered = categories.filter(c => !(c as any).parentId);

  // 1. Insert parent categories
  for (const cat of parentsOrdered) {
    await db.$executeRawUnsafe(
      `INSERT INTO Category (name, slug, "parentId", "order") VALUES ('${cat.name.replace(/'/g, "''")}', '${cat.slug}', NULL, ${cat.order})`
    );
  }

  // 2. Read back parent IDs from DB
  const parentCats = await db.category.findMany({ where: { parentId: null }, orderBy: { order: 'asc' } });
  const idxToRealId: Record<number, number> = {};
  for (let i = 0; i < parentCats.length; i++) {
    idxToRealId[i + 1] = parentCats[i].id;
  }

  // 3. Insert child categories with correct parentId
  for (const cat of categories) {
    if ((cat as any).parentId) {
      const realParentId = idxToRealId[(cat as any).parentId];
      await db.$executeRawUnsafe(
        `INSERT INTO Category (name, slug, "parentId", "order") VALUES ('${cat.name.replace(/'/g, "''")}', '${cat.slug}', ${realParentId}, ${cat.order})`
      );
    }
  }
  console.log(`   ✅ ${categories.length} categories created`);

  // === Brands ===
  console.log('🏷️ Creating brands...');
  for (const brand of brands) {
    await db.$executeRawUnsafe(
      `INSERT INTO Brand (name, slug) VALUES ('${brand.name}', '${brand.slug}')`
    );
  }
  console.log(`   ✅ ${brands.length} brands created`);

  // === Build slug→id maps from DB ===
  const allCategories = await db.category.findMany({ select: { id: true, slug: true } });
  const catMap: Record<string, number> = {};
  for (const c of allCategories) catMap[c.slug] = c.id;

  const allBrands = await db.brand.findMany({ select: { id: true, slug: true } });
  const brandMap: Record<string, number> = {};
  for (const b of allBrands) brandMap[b.slug] = b.id;

  // === Products ===
  console.log('📦 Creating products...');
  let count = 0;
  for (const p of products) {
    const brandId = brandMap[p.brand];
    const categoryId = catMap[p.cat];
    if (!brandId) { console.warn(`  ⚠️ Brand not found: ${p.brand}`); continue; }
    if (!categoryId) { console.warn(`  ⚠️ Category not found: ${p.cat}`); continue; }

    const name = p.name.replace(/'/g, "''");
    const slug = slugify(p.name, p.brand).replace(/'/g, "''");
    const model = p.model ? `'${p.model.replace(/'/g, "''")}'` : 'NULL';
    const price = p.price ?? 'NULL';
    const priceType = p.price ? "'fixed'" : "'call'";
    const availability = p.price ? "'in_stock'" : "'call'";
    const featured = p.featured ? 1 : 0;

    await db.$executeRawUnsafe(
      `INSERT INTO Product (name, slug, model, price, "priceType", availability, "categoryId", "brandId", featured, "createdAt", "updatedAt") VALUES ('${name}', '${slug}', ${model}, ${price}, ${priceType}, ${availability}, ${categoryId}, ${brandId}, ${featured}, datetime('now'), datetime('now'))`
    );
    count++;
  }
  console.log(`   ✅ ${count} products created`);

  await db.$executeRawUnsafe('PRAGMA foreign_keys = ON');

  // Stats
  const totalProducts = await db.product.count();
  const featuredProducts = await db.product.count({ where: { featured: true } });
  const categoriesWithProducts = (await db.category.findMany({ where: { products: { some: {} } } })).length;

  console.log('\n📊 Summary:');
  console.log(`   Total categories: ${categories.length}`);
  console.log(`   Total brands: ${brands.length}`);
  console.log(`   Total products: ${totalProducts}`);
  console.log(`   Featured products: ${featuredProducts}`);
  console.log(`   Categories with products: ${categoriesWithProducts}`);
  console.log('\n✅ Seed completed!');
}

main()
  .catch((e) => { console.error('❌ Seed error:', e); process.exit(1); })
  .finally(() => db.$disconnect());