import { useEffect, useState } from 'react'
import CartProvider from './cart/CartProvider'
import { useCart } from './cart/useCart'
import Bubbles from './components/Bubbles'
import CartDrawer from './components/CartDrawer'
import { Merienda, Pack, Recipes } from './components/Extras'
import Flavors from './components/Flavors'
import Fruit from './components/Fruit'
import Header from './components/Header'
import Hero from './components/Hero'
import { Buy, Faq, Footer, Nata } from './components/Info'
import Marquee from './components/Marquee'
import ProductDialog from './components/ProductDialog'
import { flavors, themeOf } from './data/flavors'
import { quickStops, supermarkets } from './data/stores'
import { flyToCart } from './flyToCart'

const prefersStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function Banners({ moving }) {
  return (
    <div className="banners">
      <Marquee moving={moving} seconds={36} className="band brand">
        {[...flavors, ...flavors].map((f, i) => <span key={i}>mogu mogu <Fruit id={f.id} /></span>)}
      </Marquee>
      <Marquee moving={moving} seconds={60} reverse className="band stores-band">
        {[...quickStops, ...supermarkets].map((s) => <span key={s}>{s} <i /></span>)}
      </Marquee>
    </div>
  )
}

function Site() {
  const { add } = useCart()
  const [flavor, setFlavor] = useState(flavors[0])
  const [details, setDetails] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [moving, setMoving] = useState(() => !prefersStill())
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2500)
    return () => clearTimeout(timer)
  }, [toast])

  // The hero changes flavor by itself until the visitor picks one.
  useEffect(() => {
    if (!moving || touched) return
    const timer = setInterval(() => {
      if (document.hidden || scrollY > innerHeight * 0.4 || document.querySelector('dialog[open]')) return
      setFlavor((now) => flavors[(flavors.indexOf(now) + 1) % flavors.length])
    }, 6000)
    return () => clearInterval(timer)
  }, [moving, touched])

  const pick = (f) => {
    setTouched(true)
    setFlavor(f)
  }

  const addToCart = (f, qty, event) => {
    setTouched(true)
    flyToCart(event.currentTarget.closest('[data-fly]')?.querySelector('.bottle'))
    add(f.id, qty)
    setDetails(null)
    setToast({ text: `${qty} ${f.name} added to cart` })
  }

  const addPack = (pack) => {
    pack.forEach((f) => add(f.id))
    setToast({ text: 'Six-pack added to cart' })
  }

  return (
    <div className="site" style={themeOf(flavor)}>
      <Header onCart={() => setCartOpen(true)} />
      <main>
        <Hero flavor={flavor} onPick={pick} onAdd={addToCart} moving={moving} onToggleMoving={() => setMoving(!moving)} />
        <Banners moving={moving} />
        <Flavors onAdd={addToCart} onDetails={setDetails} />
        <Pack onAddPack={addPack} />
        <Merienda flavor={flavor} onPick={pick} />
        <Nata />
        <Recipes />
        <Buy moving={moving} />
        <Faq />
      </main>
      <Footer />
      <Bubbles flavor={flavor} />
      <ProductDialog flavor={details} onClose={() => setDetails(null)} onAdd={addToCart} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <div className="toast" role="status">{toast && <span>{toast.text}</span>}</div>
    </div>
  )
}

export default function App() {
  return <CartProvider><Site /></CartProvider>
}
