/**
 * Lifestyle photography from Unsplash (free license, https://unsplash.com/license).
 * Placeholder mood imagery until MGM's own brand photo shoot.
 * IDs were taken from unsplash.com search results and visually checked.
 */
export const PHOTOS = {
  phoneCharging: '1557767382-97b28f5488e7', // phone with white charging cable
  orangeCables: '1572721546624-05bf65ad7679', // orange braided USB cables, blue bg
  blackCable: '1595756630452-736bc8ef3693', // coiled black USB-C cable
  circuitDark: '1592659762303-90081d34b277', // dark circuit board, gold pads
  keyboard: '1618384887929-16ec33fab9ef', // black keyboard with orange keys
  mouseDark: '1615663245857-ac93bb7c39e7', // black mouse on black surface
  laptopDesk: '1498049794561-7780e7231661', // laptop, phone, headphones on white desk
  warehouse: '1553413077-190dd305871c', // warehouse aisle with shelves
  warehouse2: '1587293852726-70cdb56c2866', // boxes on racks
  storeBrowsing: '1761494296583-99b15e9063c5', // shopper in electronics store
  storeModern: '1777073233428-ff338440ccad', // modern electronics store
  deskSetup: '1614624532983-4ce03382d63d', // desk setup with monitor
} as const

export type PhotoKey = keyof typeof PHOTOS

export const unsplash = (key: PhotoKey, w = 1200, h?: number) =>
  `https://images.unsplash.com/photo-${PHOTOS[key]}?auto=format&fit=crop&q=70&w=${w}${h ? `&h=${h}` : ''}`

export const unsplashSet = (key: PhotoKey, widths = [480, 800, 1200, 1800]) =>
  widths.map((w) => `${unsplash(key, w)} ${w}w`).join(', ')
