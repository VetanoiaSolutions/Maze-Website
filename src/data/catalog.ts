import type { L10n } from '../i18n'

export type CategoryId = 'mobile-chargers' | 'laptop-chargers' | 'cables' | 'mice' | 'keyboards'

export type Category = {
  id: CategoryId
  name: L10n
  blurb: L10n
}

export const CATEGORIES: Category[] = [
  {
    id: 'mobile-chargers',
    name: { en: 'Mobile chargers', ar: 'شواحن موبايل' },
    blurb: { en: 'Fast PD, QC & PPS wall chargers', ar: 'شواحن حائط سريعة PD وQC وPPS' },
  },
  {
    id: 'laptop-chargers',
    name: { en: 'Laptop chargers', ar: 'شواحن لابتوب' },
    blurb: { en: 'GaN & universal adapters', ar: 'شواحن GaN ويونيفرسال' },
  },
  {
    id: 'cables',
    name: { en: 'Charging cables', ar: 'كابلات شحن' },
    blurb: { en: 'Silicone-gel, up to 6A', ar: 'سيليكون جل حتى ٦ أمبير' },
  },
  {
    id: 'mice',
    name: { en: 'Mice', ar: 'ماوس' },
    blurb: { en: 'Wired & wireless, precise sensors', ar: 'سلكي ولاسلكي بحساسات دقيقة' },
  },
  {
    id: 'keyboards',
    name: { en: 'Keyboards', ar: 'كيبوردات' },
    blurb: { en: 'Quiet keys, Arabic / English layout', ar: 'أزرار هادية وحروف عربي/إنجليزي' },
  },
]

export type Spec = { label: L10n; value: L10n }

export type Product = {
  slug: string
  sku: string
  category: CategoryId
  name: L10n
  tagline: L10n
  overview: L10n
  highlights: L10n[]
  specs: Spec[]
  /** Real photography. Empty → branded placeholder tile is shown. */
  images: string[]
  status: 'in-stock' | 'coming-soon'
  warrantyMonths: number
  featured?: boolean
  /** Headline number shown on the card, packaging-style (e.g. 150W, 6A) */
  badge?: string
  attrs: {
    connection?: 'wired' | 'wireless'
    connectors?: string[]
    watts?: number
    dpi?: number
  }
  /** true = sample content until client sends the real spec sheet */
  sample?: boolean
}

const s = (en: string, ar: string): L10n => ({ en, ar })
const spec = (le: string, la: string, ve: string, va = ve): Spec => ({ label: s(le, la), value: s(ve, va) })

export const PRODUCTS: Product[] = [
  // ─── REAL products (from client photos) ───────────────────────
  {
    slug: 'ca-122-150w-super-fast-charger',
    sku: 'CA-122',
    category: 'mobile-chargers',
    name: s('CA-122 150W High Power Charger', 'شاحن CA-122 هاي باور ١٥٠ وات'),
    tagline: s('Super fast 5.0 · QC + PD · PPS', 'سوبر فاست 5.0 · QC + PD · PPS'),
    overview: s(
      'A compact three-port wall charger that delivers up to 150W across USB-A and two USB-C ports. QC, PD and PPS fast-charging protocols are supported, so phones, tablets and many laptops charge at full speed from a single plug.',
      'شاحن حائط صغير بثلاث منافذ بيدّي لحد ١٥٠ وات على منفذ USB-A ومنفذين USB-C. بيدعم بروتوكولات الشحن السريع QC وPD وPPS، علشان الموبايل والتابلت وأغلب اللابتوبات تشحن بأقصى سرعة من فيشة واحدة.',
    ),
    highlights: [
      s('Up to 150W total output across 3 ports', 'قدرة إجمالية لحد ١٥٠ وات على ٣ منافذ'),
      s('PPS support for Samsung Super Fast Charging', 'يدعم PPS للشحن فائق السرعة لأجهزة سامسونج'),
      s('Power Delivery (PD) + Quick Charge (QC) 5.0', 'يدعم Power Delivery وQuick Charge 5.0'),
      s('Smart chip splits power between devices safely', 'شريحة ذكية بتوزع الطاقة على الأجهزة بأمان'),
      s('Fire-resistant housing with over-heat protection', 'جسم مقاوم للحريق مع حماية من السخونة الزيادة'),
    ],
    specs: [
      spec('Model', 'الموديل', 'CA-122'),
      spec('Max output', 'أقصى قدرة', '150W'),
      spec('Ports', 'المنافذ', '1× USB-A, 2× USB-C', '١ USB-A، ٢ USB-C'),
      spec('Protocols', 'البروتوكولات', 'PD, QC 5.0, PPS'),
      spec('Input', 'الدخل', 'AC 100–240V, 50/60Hz'),
      spec('Plug type', 'نوع الفيشة', 'EU 2-pin', 'أوروبي سلكتين'),
      spec('Housing', 'الخامة', 'Fire-resistant PC, metallic gray finish', 'PC مقاوم للحريق، لون رمادي معدني'),
      spec('Certifications', 'الشهادات', 'CE, FCC, RoHS'),
    ],
    images: ['/products/hero-ca-122.webp', '/products/ca-122-photo.jpg'],
    status: 'in-stock',
    warrantyMonths: 12,
    featured: true,
    badge: '150W',
    attrs: { connection: 'wired', connectors: ['USB-C', 'USB-A'], watts: 150 },
  },
  {
    slug: 'd30c-6a-silicone-gel-cable',
    sku: 'D30C',
    category: 'cables',
    name: s('D30C 6A Silicone Gel Cable', 'كابل D30C سيليكون جل ٦ أمبير'),
    tagline: s('100% silicone gel · 1m · Super durable', 'سيليكون جل ١٠٠٪ · ١ متر · متين جداً'),
    overview: s(
      'A soft, tangle-free silicone-gel charging cable rated for up to 6A. A pure copper core gives fast charging and high-speed data transfer, while reinforced, ribbed strain relief resists bending at both ends.',
      'كابل شحن من السيليكون جل الناعم ومبيتلخبطش، بيستحمل لحد ٦ أمبير. قلب النحاس النقي بيدي شحن سريع ونقل بيانات عالي السرعة، والأطراف المقواة بتستحمل الثني من الناحيتين.',
    ),
    highlights: [
      s('6A max current for quick charge', 'تيار لحد ٦ أمبير للشحن السريع'),
      s('100% silicone gel jacket, soft and tangle-free', 'غلاف سيليكون جل ١٠٠٪ ناعم ومبيتلخبطش'),
      s('Pure copper conductors for stable power & data', 'موصلات نحاس نقي لطاقة وبيانات مستقرة'),
      s('Ribbed strain relief resists bending damage', 'أطراف مقواة بتقاوم الكسر من الثني'),
      s('Available in USB-C, Lightning and Micro-USB', 'متاح بمنفذ Type-C ولايتنينج وميكرو'),
    ],
    specs: [
      spec('Model', 'الموديل', 'D30C'),
      spec('Max current', 'أقصى تيار', '6A'),
      spec('Length', 'الطول', '1 m', '١ متر'),
      spec('Connectors', 'المنافذ', 'USB-A → USB-C / Lightning / Micro-USB', 'USB-A ← Type-C / لايتنينج / ميكرو'),
      spec('Jacket', 'الغلاف', '100% silicone gel', 'سيليكون جل ١٠٠٪'),
      spec('Conductor', 'الموصل', 'Pure copper', 'نحاس نقي'),
      spec('Colors', 'الألوان', 'Black, white, blue, green', 'أسود، أبيض، أزرق، أخضر'),
      spec('Certifications', 'الشهادات', 'CE, FCC, RoHS'),
    ],
    images: ['/products/hero-d30c.webp', '/products/hero-d30c-colors.webp', '/products/d30c-photo.jpg'],
    status: 'in-stock',
    warrantyMonths: 12,
    featured: true,
    badge: '6A',
    attrs: { connection: 'wired', connectors: ['USB-C', 'Lightning', 'Micro-USB'] },
  },

  // ─── SAMPLE products (placeholders until client spec sheets arrive) ──
  {
    slug: 'ca-45-pd-charger',
    sku: 'CA-45',
    category: 'mobile-chargers',
    name: s('CA-45 45W PD Charger', 'شاحن CA-45 بقدرة ٤٥ وات PD'),
    tagline: s('Dual USB-C · PD 3.0', 'منفذين USB-C · PD 3.0'),
    overview: s(
      'A pocket-size dual USB-C charger for phones and tablets, with PD 3.0 and PPS for fast, cool charging.',
      'شاحن صغير بمنفذين USB-C للموبايل والتابلت، بيدعم PD 3.0 وPPS لشحن سريع ومن غير سخونة.',
    ),
    highlights: [
      s('45W total output', 'قدرة إجمالية ٤٥ وات'),
      s('Dual USB-C ports', 'منفذين USB-C'),
      s('PD 3.0 & PPS', 'يدعم PD 3.0 وPPS'),
    ],
    specs: [
      spec('Model', 'الموديل', 'CA-45'),
      spec('Max output', 'أقصى قدرة', '45W'),
      spec('Ports', 'المنافذ', '2× USB-C', '٢ USB-C'),
      spec('Protocols', 'البروتوكولات', 'PD 3.0, PPS'),
    ],
    images: [],
    status: 'in-stock',
    warrantyMonths: 12,
    badge: '45W',
    attrs: { connection: 'wired', connectors: ['USB-C'], watts: 45 },
    sample: true,
  },
  {
    slug: 'la-65-gan-laptop-charger',
    sku: 'LA-65',
    category: 'laptop-chargers',
    name: s('LA-65 65W GaN Laptop Charger', 'شاحن لابتوب LA-65 GaN بقدرة ٦٥ وات'),
    tagline: s('GaN · USB-C PD · Universal', 'GaN · USB-C PD · يونيفرسال'),
    overview: s(
      'A compact GaN charger that powers USB-C laptops, tablets and phones, half the size of a standard laptop brick.',
      'شاحن GaN صغير بيشحن اللابتوبات والتابلت والموبايل بمنفذ USB-C، وحجمه نص حجم شاحن اللابتوب العادي.',
    ),
    highlights: [
      s('65W GaN technology, runs cooler', 'تقنية GaN بقدرة ٦٥ وات وحرارة أقل'),
      s('Charges USB-C laptops, tablets & phones', 'بيشحن اللابتوب والتابلت والموبايل USB-C'),
      s('Foldable plug for travel', 'فيشة بتتطوي للسفر'),
    ],
    specs: [
      spec('Model', 'الموديل', 'LA-65'),
      spec('Max output', 'أقصى قدرة', '65W'),
      spec('Technology', 'التقنية', 'GaN'),
      spec('Ports', 'المنافذ', '2× USB-C, 1× USB-A', '٢ USB-C، ١ USB-A'),
    ],
    images: [],
    status: 'in-stock',
    warrantyMonths: 24,
    featured: true,
    badge: '65W',
    attrs: { connection: 'wired', connectors: ['USB-C', 'USB-A'], watts: 65 },
    sample: true,
  },
  {
    slug: 'la-90-universal-laptop-charger',
    sku: 'LA-90',
    category: 'laptop-chargers',
    name: s('LA-90 90W Universal Laptop Adapter', 'شاحن لابتوب يونيفرسال LA-90 بقدرة ٩٠ وات'),
    tagline: s('8 interchangeable tips', '٨ أطراف قابلة للتغيير'),
    overview: s(
      'A universal barrel-tip laptop adapter with eight interchangeable tips for the most common laptop brands.',
      'شاحن لابتوب يونيفرسال بـ ٨ أطراف قابلة للتغيير لأشهر ماركات اللابتوب.',
    ),
    highlights: [
      s('90W output with auto voltage detection', 'قدرة ٩٠ وات مع ضبط تلقائي للفولت'),
      s('8 tips for HP, Dell, Lenovo, Asus & more', '٨ أطراف لـ HP وDell وLenovo وAsus وغيرهم'),
      s('Short-circuit & surge protection', 'حماية من الماس والتيار الزايد'),
    ],
    specs: [
      spec('Model', 'الموديل', 'LA-90'),
      spec('Max output', 'أقصى قدرة', '90W'),
      spec('Output voltage', 'فولت الخرج', '15–20V auto', '١٥–٢٠ فولت تلقائي'),
      spec('Tips included', 'الأطراف', '8'),
    ],
    images: [],
    status: 'coming-soon',
    warrantyMonths: 12,
    badge: '90W',
    attrs: { connection: 'wired', connectors: ['DC Barrel'], watts: 90 },
    sample: true,
  },
  {
    slug: 'd20l-lightning-cable',
    sku: 'D20L',
    category: 'cables',
    name: s('D20L Braided Lightning Cable', 'كابل D20L لايتنينج مضفر'),
    tagline: s('Nylon braided · 2m', 'نايلون مضفر · ٢ متر'),
    overview: s(
      'A 2-metre nylon-braided Lightning cable for iPhone and iPad, built to survive daily bending.',
      'كابل لايتنينج مضفر بالنايلون بطول ٢ متر للآيفون والآيباد، معمول يستحمل الثني اليومي.',
    ),
    highlights: [
      s('2m length for bed & car', 'طول ٢ متر للسرير والعربية'),
      s('Nylon braided jacket', 'غلاف نايلون مضفر'),
      s('Supports fast charging', 'يدعم الشحن السريع'),
    ],
    specs: [
      spec('Model', 'الموديل', 'D20L'),
      spec('Max current', 'أقصى تيار', '2.4A', '٢٫٤ أمبير'),
      spec('Length', 'الطول', '2 m', '٢ متر'),
      spec('Connectors', 'المنافذ', 'USB-A → Lightning', 'USB-A ← لايتنينج'),
    ],
    images: [],
    status: 'in-stock',
    warrantyMonths: 12,
    badge: '2M',
    attrs: { connection: 'wired', connectors: ['Lightning'] },
    sample: true,
  },
  {
    slug: 'cc-100-usb-c-to-c-cable',
    sku: 'CC-100',
    category: 'cables',
    name: s('CC-100 100W USB-C to USB-C Cable', 'كابل CC-100 من Type-C لـ Type-C بقدرة ١٠٠ وات'),
    tagline: s('100W PD · E-marker chip', '١٠٠ وات PD · شريحة E-marker'),
    overview: s(
      'A USB-C to USB-C cable with an E-marker chip for safe 100W laptop charging.',
      'كابل Type-C لـ Type-C بشريحة E-marker لشحن اللابتوب بأمان بقدرة ١٠٠ وات.',
    ),
    highlights: [
      s('100W Power Delivery', 'باور ديليفري ١٠٠ وات'),
      s('E-marker chip for safe high power', 'شريحة E-marker لأمان القدرة العالية'),
      s('Charges laptops, tablets & phones', 'بيشحن اللابتوب والتابلت والموبايل'),
    ],
    specs: [
      spec('Model', 'الموديل', 'CC-100'),
      spec('Max power', 'أقصى قدرة', '100W'),
      spec('Length', 'الطول', '1.2 m', '١٫٢ متر'),
      spec('Connectors', 'المنافذ', 'USB-C ↔ USB-C'),
    ],
    images: [],
    status: 'in-stock',
    warrantyMonths: 12,
    badge: '100W',
    attrs: { connection: 'wired', connectors: ['USB-C'], watts: 100 },
    sample: true,
  },
  {
    slug: 'mw-310-wireless-mouse',
    sku: 'MW-310',
    category: 'mice',
    name: s('MW-310 Silent Wireless Mouse', 'ماوس لاسلكي MW-310 صامت'),
    tagline: s('2.4GHz · 1600 DPI · Silent clicks', '2.4GHz · ١٦٠٠ DPI · كليك صامت'),
    overview: s(
      'A comfortable wireless mouse with silent clicks and adjustable DPI, ideal for office and study.',
      'ماوس لاسلكي مريح بكليك صامت وDPI قابل للتعديل، مناسب للمكتب والمذاكرة.',
    ),
    highlights: [
      s('Silent clicks, 90% quieter', 'كليك صامت أهدى بنسبة ٩٠٪'),
      s('800 / 1200 / 1600 DPI switch', 'مفتاح DPI ‏٨٠٠ / ١٢٠٠ / ١٦٠٠'),
      s('Up to 12 months on one AA battery', 'لحد ١٢ شهر على بطارية AA واحدة'),
    ],
    specs: [
      spec('Model', 'الموديل', 'MW-310'),
      spec('Connection', 'التوصيل', '2.4GHz USB receiver', 'مستقبل USB ‏2.4GHz'),
      spec('DPI', 'DPI', '800 / 1200 / 1600'),
      spec('Buttons', 'الأزرار', '4'),
    ],
    images: [],
    status: 'in-stock',
    warrantyMonths: 12,
    featured: true,
    badge: '1600',
    attrs: { connection: 'wireless', dpi: 1600 },
    sample: true,
  },
  {
    slug: 'm-120-wired-mouse',
    sku: 'M-120',
    category: 'mice',
    name: s('M-120 Wired Optical Mouse', 'ماوس سلكي M-120'),
    tagline: s('USB · 1200 DPI', 'USB · ١٢٠٠ DPI'),
    overview: s(
      'A reliable plug-and-play optical mouse with a 1.5m cable.',
      'ماوس أوبتيكال سلكي، توصيل مباشر من غير تعريفات، بسلك ١٫٥ متر.',
    ),
    highlights: [
      s('Plug & play, no drivers', 'توصيل مباشر من غير تعريفات'),
      s('1200 DPI optical sensor', 'حساس أوبتيكال ١٢٠٠ DPI'),
      s('Ambidextrous design', 'تصميم مناسب لليد اليمين والشمال'),
    ],
    specs: [
      spec('Model', 'الموديل', 'M-120'),
      spec('Connection', 'التوصيل', 'USB-A wired', 'سلكي USB-A'),
      spec('DPI', 'DPI', '1200'),
      spec('Cable length', 'طول السلك', '1.5 m', '١٫٥ متر'),
    ],
    images: [],
    status: 'in-stock',
    warrantyMonths: 12,
    badge: '1200',
    attrs: { connection: 'wired', connectors: ['USB-A'], dpi: 1200 },
    sample: true,
  },
  {
    slug: 'kw-500-wireless-keyboard-combo',
    sku: 'KW-500',
    category: 'keyboards',
    name: s('KW-500 Wireless Keyboard & Mouse Combo', 'كومبو كيبورد وماوس لاسلكي KW-500'),
    tagline: s('Arabic / English · Quiet keys', 'عربي / إنجليزي · أزرار هادية'),
    overview: s(
      'A full-size wireless keyboard and mouse set sharing one USB receiver, with laser-printed Arabic/English keys.',
      'طقم كيبورد وماوس لاسلكي بمستقبل USB واحد، والحروف عربي/إنجليزي مطبوعة بالليزر.',
    ),
    highlights: [
      s('One receiver for keyboard & mouse', 'مستقبل واحد للكيبورد والماوس'),
      s('Laser-printed Arabic / English keys', 'حروف عربي/إنجليزي مطبوعة بالليزر'),
      s('Spill-resistant design', 'مقاوم لانسكاب السوائل'),
    ],
    specs: [
      spec('Model', 'الموديل', 'KW-500'),
      spec('Connection', 'التوصيل', '2.4GHz USB receiver', 'مستقبل USB ‏2.4GHz'),
      spec('Layout', 'الحروف', 'Arabic / English, full size', 'عربي / إنجليزي، حجم كامل'),
      spec('Mouse DPI', 'DPI الماوس', '1200'),
    ],
    images: [],
    status: 'in-stock',
    warrantyMonths: 12,
    featured: true,
    badge: 'AR/EN',
    attrs: { connection: 'wireless', dpi: 1200 },
    sample: true,
  },
  {
    slug: 'k-200-wired-keyboard',
    sku: 'K-200',
    category: 'keyboards',
    name: s('K-200 Wired Office Keyboard', 'كيبورد مكتبي سلكي K-200'),
    tagline: s('USB · Arabic / English', 'USB · عربي / إنجليزي'),
    overview: s(
      'A durable full-size USB keyboard with quiet, low-profile keys for office use.',
      'كيبورد USB حجم كامل وعملي، بأزرار هادية ومنخفضة للاستخدام المكتبي.',
    ),
    highlights: [
      s('Quiet low-profile keys', 'أزرار هادية ومنخفضة'),
      s('Arabic / English layout', 'حروف عربي / إنجليزي'),
      s('Adjustable tilt legs', 'رجول لتعديل الميل'),
    ],
    specs: [
      spec('Model', 'الموديل', 'K-200'),
      spec('Connection', 'التوصيل', 'USB-A wired', 'سلكي USB-A'),
      spec('Layout', 'الحروف', 'Arabic / English, full size', 'عربي / إنجليزي، حجم كامل'),
      spec('Cable length', 'طول السلك', '1.5 m', '١٫٥ متر'),
    ],
    images: [],
    status: 'coming-soon',
    warrantyMonths: 12,
    badge: 'USB',
    attrs: { connection: 'wired', connectors: ['USB-A'] },
    sample: true,
  },
]

export const productBySlug = (slug?: string) => PRODUCTS.find((p) => p.slug === slug)
export const categoryById = (id?: string) => CATEGORIES.find((c) => c.id === id)
export const countIn = (id: CategoryId) => PRODUCTS.filter((p) => p.category === id).length

export const CONNECTORS = ['USB-C', 'USB-A', 'Lightning', 'Micro-USB', 'DC Barrel']

export const POWER_BUCKETS = [
  { id: 'lt50', label: s('Up to 45W', 'حتى ٤٥ وات'), test: (w: number) => w <= 45 },
  { id: '50-99', label: s('46–99W', '٤٦–٩٩ وات'), test: (w: number) => w > 45 && w < 100 },
  { id: '100p', label: s('100W +', '١٠٠ وات فأكثر'), test: (w: number) => w >= 100 },
]

export function relatedTo(p: Product, n = 4): Product[] {
  // same category first, then complementary (charger ↔ cable, mouse ↔ keyboard)
  const pair: Record<CategoryId, CategoryId[]> = {
    'mobile-chargers': ['cables'],
    'laptop-chargers': ['cables'],
    cables: ['mobile-chargers', 'laptop-chargers'],
    mice: ['keyboards'],
    keyboards: ['mice'],
  }
  const same = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category)
  const comp = PRODUCTS.filter((x) => pair[p.category].includes(x.category))
  return [...same, ...comp].slice(0, n)
}
