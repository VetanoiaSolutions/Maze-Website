import type { L10n } from '../i18n'

/** ⚠️ SAMPLE dealers: replace with the client's Excel import. */
export type Dealer = {
  id: string
  name: L10n
  governorate: string // key into GOVERNORATES
  area: L10n
  address: L10n
  phone: string
  hours: L10n
  mapsQuery: string
}

export const GOVERNORATES: Record<string, L10n> = {
  cairo: { en: 'Cairo', ar: 'القاهرة' },
  giza: { en: 'Giza', ar: 'الجيزة' },
  alex: { en: 'Alexandria', ar: 'الإسكندرية' },
  qalyubia: { en: 'Qalyubia', ar: 'القليوبية' },
  dakahlia: { en: 'Dakahlia', ar: 'الدقهلية' },
  gharbia: { en: 'Gharbia', ar: 'الغربية' },
  sharqia: { en: 'Sharqia', ar: 'الشرقية' },
  minya: { en: 'Minya', ar: 'المنيا' },
  assiut: { en: 'Assiut', ar: 'أسيوط' },
  sohag: { en: 'Sohag', ar: 'سوهاج' },
  red_sea: { en: 'Red Sea', ar: 'البحر الأحمر' },
}

const h = { en: 'Daily 11:00 – 23:00', ar: 'يومياً ١١ص – ١١م' }

export const DEALERS: Dealer[] = [
  {
    id: 'd1',
    name: { en: 'Tech Zone Store', ar: 'تك زون' },
    governorate: 'cairo',
    area: { en: 'Nasr City', ar: 'مدينة نصر' },
    address: { en: '12 Abbas El Akkad St., Nasr City', ar: '١٢ ش عباس العقاد، مدينة نصر' },
    phone: '+20 100 000 0001',
    hours: h,
    mapsQuery: 'Abbas El Akkad Nasr City Cairo',
  },
  {
    id: 'd2',
    name: { en: 'Mobile Hub Downtown', ar: 'موبايل هب وسط البلد' },
    governorate: 'cairo',
    area: { en: 'Downtown', ar: 'وسط البلد' },
    address: { en: '5 Abdel Khalek Tharwat St., Downtown', ar: '٥ ش عبد الخالق ثروت، وسط البلد' },
    phone: '+20 100 000 0002',
    hours: h,
    mapsQuery: 'Abdel Khalek Tharwat Downtown Cairo',
  },
  {
    id: 'd3',
    name: { en: 'Smart Accessories', ar: 'سمارت أكسسوارز' },
    governorate: 'cairo',
    area: { en: 'Heliopolis', ar: 'مصر الجديدة' },
    address: { en: '44 El Merghany St., Heliopolis', ar: '٤٤ ش الميرغني، مصر الجديدة' },
    phone: '+20 100 000 0003',
    hours: h,
    mapsQuery: 'El Merghany Heliopolis Cairo',
  },
  {
    id: 'd4',
    name: { en: 'Giza Mobile Center', ar: 'مركز الجيزة للموبايل' },
    governorate: 'giza',
    area: { en: 'Dokki', ar: 'الدقي' },
    address: { en: '18 Tahrir St., Dokki', ar: '١٨ ش التحرير، الدقي' },
    phone: '+20 100 000 0004',
    hours: h,
    mapsQuery: 'Tahrir Street Dokki Giza',
  },
  {
    id: 'd5',
    name: { en: 'October Tech', ar: 'أكتوبر تك' },
    governorate: 'giza',
    area: { en: '6th of October', ar: '٦ أكتوبر' },
    address: { en: 'Mall of Arabia, Gate 3', ar: 'مول العرب، بوابة ٣' },
    phone: '+20 100 000 0005',
    hours: { en: 'Daily 10:00 – 24:00', ar: 'يومياً ١٠ص – ١٢م' },
    mapsQuery: 'Mall of Arabia 6th of October',
  },
  {
    id: 'd6',
    name: { en: 'Alex Gadgets', ar: 'أليكس جادجتس' },
    governorate: 'alex',
    area: { en: 'Smouha', ar: 'سموحة' },
    address: { en: '9 Victor Emmanuel Sq., Smouha', ar: '٩ ميدان فيكتور عمانويل، سموحة' },
    phone: '+20 100 000 0006',
    hours: h,
    mapsQuery: 'Victor Emmanuel Square Smouha Alexandria',
  },
  {
    id: 'd7',
    name: { en: 'Delta Mobile', ar: 'دلتا موبايل' },
    governorate: 'dakahlia',
    area: { en: 'Mansoura', ar: 'المنصورة' },
    address: { en: '27 El Gomhoria St., Mansoura', ar: '٢٧ ش الجمهورية، المنصورة' },
    phone: '+20 100 000 0007',
    hours: h,
    mapsQuery: 'El Gomhoria Street Mansoura',
  },
  {
    id: 'd8',
    name: { en: 'Tanta Tech House', ar: 'تك هاوس طنطا' },
    governorate: 'gharbia',
    area: { en: 'Tanta', ar: 'طنطا' },
    address: { en: '3 El Bahr St., Tanta', ar: '٣ ش البحر، طنطا' },
    phone: '+20 100 000 0008',
    hours: h,
    mapsQuery: 'El Bahr Street Tanta',
  },
]

export const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
