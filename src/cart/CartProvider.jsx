import { useEffect, useState } from 'react'
import { flavors } from '../data/flavors'
import { CartContext, MAX_QTY } from './useCart'

const KEY = 'mogu-cart'
const clamp = (n) => Math.min(MAX_QTY, Math.max(0, Math.floor(Number(n)) || 0))

// The cart is a map of flavor id -> quantity; prices always come from flavors.js.
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? {}
    return Object.fromEntries(flavors.map((f) => [f.id, clamp(saved[f.id])]))
  } catch {
    return {}
  }
}

export default function CartProvider({ children }) {
  const [quantities, setQuantities] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(quantities))
    } catch {
      // Storage can be blocked in private browsing; the cart still works until reload.
    }
  }, [quantities])

  const items = flavors
    .filter((f) => quantities[f.id] > 0)
    .map((f) => ({ ...f, qty: quantities[f.id] }))

  const value = {
    items,
    count: items.reduce((sum, i) => sum + i.qty, 0),
    total: items.reduce((sum, i) => sum + i.qty * i.price, 0),
    add: (id, qty = 1) => setQuantities((q) => ({ ...q, [id]: clamp((q[id] ?? 0) + qty) })),
    setQty: (id, qty) => setQuantities((q) => ({ ...q, [id]: clamp(qty) })),
    clear: () => setQuantities({}),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
