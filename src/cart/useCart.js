import { createContext, useContext } from 'react'

export const MAX_QTY = 24
export const CartContext = createContext(null)
export const useCart = () => useContext(CartContext)
