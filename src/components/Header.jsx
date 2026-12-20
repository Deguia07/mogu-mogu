import { useState } from 'react'
import { useCart } from '../cart/useCart'

const LINKS = [
  ['#flavors', 'Flavors'],
  ['#pack', 'Six-pack'],
  ['#merienda', 'Merienda'],
  ['#nata', 'Nata'],
  ['#buy', 'Where to buy'],
  ['#faq', 'FAQ'],
]

export default function Header({ onCart }) {
  const { count } = useCart()
  const [menu, setMenu] = useState(false)

  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="logo" href="#top" onClick={() => setMenu(false)}>mogu mogu</a>
        <nav id="menu" className={menu ? 'nav open' : 'nav'} aria-label="Main">
          {LINKS.map(([href, text]) => (
            <a key={href} href={href} onClick={() => setMenu(false)}>{text}</a>
          ))}
        </nav>
        <button type="button" id="cart-button" className="btn small" onClick={onCart} aria-label={`Cart, ${count} ${count === 1 ? 'bottle' : 'bottles'}`}>
          Cart <span className="count">{count}</span>
        </button>
        <button type="button" className="icon-btn menu-btn" aria-label="Menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={menu ? 'M6 6 18 18M18 6 6 18' : 'M4 8H20M4 16H20'} /></svg>
        </button>
      </div>
    </header>
  )
}
