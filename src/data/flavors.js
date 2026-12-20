// Edit names, notes and prices here. Prices are in Philippine pesos.
// glow = light passing through the drink, pair = merienda match
// bg = page tint, liquid = drink color, accent = buttons, ink = text on the tint
export const flavors = [
  {
    id: 'mango',
    glow: '#ffd76a',
    pair: 'turon',
    pairNote: 'Crispy caramelized saging outside, cold mango right after.',
    name: 'Mango',
    price: 55,
    note: 'Ripe, golden and sweet.',
    about: 'Sunny mango with chewy nata de coco in every sip. Best straight from the ref on a hot afternoon.',
    bg: '#ffd35c', liquid: '#ffae1a', accent: '#ad4300', ink: '#472000',
  },
  {
    id: 'lychee',
    glow: '#ffe3e6',
    pair: 'lumpiang shanghai',
    pairNote: 'Light enough to keep up with the whole platter.',
    name: 'Lychee',
    price: 55,
    note: 'Light, floral and fresh.',
    about: 'Delicate lychee that stays light from the first sip to the last cube. An easy one to start with.',
    bg: '#ffdbe0', liquid: '#f9b4c0', accent: '#b8274a', ink: '#4a0e1f',
  },
  {
    id: 'strawberry',
    glow: '#ff8e9b',
    pair: 'ensaymada',
    pairNote: 'Butter, sugar, cheese and berries. No notes.',
    name: 'Strawberry',
    price: 55,
    note: 'Berry sweet, a little tangy.',
    about: 'Bright strawberry with a small tangy kick. A good merienda partner for anything salty.',
    bg: '#ffa9b5', liquid: '#f04a63', accent: '#a30f28', ink: '#4d0714',
  },
  {
    id: 'grape',
    glow: '#b48ae6',
    pair: 'cheese pandesal',
    pairNote: 'Salty cheese and grape, still warm from the panaderya.',
    name: 'Grape',
    price: 55,
    note: 'Deep, juicy and bold.',
    about: 'The boldest of the bunch. Big grape flavor, deep purple color and plenty to chew on.',
    bg: '#d0bdf7', liquid: '#8450c9', accent: '#5b2a9d', ink: '#2b1152',
  },
  {
    id: 'coconut',
    glow: '#ffffff',
    pair: 'bibingka',
    pairNote: 'Coconut on coconut. Lola approves.',
    name: 'Coconut',
    price: 55,
    note: 'Cool, mellow and creamy.',
    about: 'Coconut drink with coconut cubes. Mellow, cooling and the most classic pairing of them all.',
    bg: '#c5e9f1', liquid: '#e3f1ee', accent: '#0b6479', ink: '#08343f',
  },
  {
    id: 'melon',
    glow: '#cdea88',
    pair: 'fishball',
    pairNote: 'Sweet sauce or spicy, the melon cools it down.',
    name: 'Melon',
    price: 55,
    note: 'Smooth, cool and fragrant.',
    about: 'Soft green melon that tastes like a cold palamig, with nata already inside.',
    bg: '#cbe892', liquid: '#9ccb4b', accent: '#38680f', ink: '#1d3a06',
  },
]

export const peso = (amount) =>
  new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 }).format(amount)

export const themeOf = (f) => ({
  '--bg': f.bg, '--liquid': f.liquid, '--accent': f.accent, '--ink': f.ink,
})
