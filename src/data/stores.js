// Store partners listed on https://mogumogumanila.com/where-to-buy/ (checked December 2026)
export const quickStops = ['7-Eleven', 'FamilyMart', 'All Day', 'Mercury Drug', 'Watsons', 'South Star Drug', 'Alfamart']

export const supermarkets = [
  'SM Supermarket', 'SM Hypermarket', 'Savemore', 'Robinsons Supermarket', 'Metro Supermarket', 'Shopwise', 'WalterMart',
  'Super 8', 'South Supermarket', 'Ever Supermarket', 'Iloilo Supermart', 'Wellcome', 'Citimart',
]

export const online = [
  ['Watsons', 'https://www.watsons.com.ph/all-brands/b/164118/mogu-mogu'],
  ['Lazada', 'https://www.lazada.com.ph/shop-beverages/mogu-mogu/'],
  ['Shopee', 'https://shopee.ph/search?keyword=mogu%20mogu'],
]

export const mapLink = (store) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${store} near me, Philippines`)}`
