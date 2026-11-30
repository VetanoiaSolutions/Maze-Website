/**
 * Site-wide contact config.
 * ⚠️ PLACEHOLDERS: replace with MGM Technology's real details before launch.
 */
export const SITE = {
  whatsapp: '201000000000', // international format, no "+"; placeholder
  phone: '+20 100 000 0000',
  email: 'info@maze-tech.com',
  address: {
    en: 'Cairo, Egypt',
    ar: 'القاهرة، مصر',
  },
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    tiktok: 'https://tiktok.com/',
  },
}

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
