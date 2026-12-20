import { useState } from 'react'
import { flavors, peso } from '../data/flavors'
import Bottle from './Bottle'
import Fruit from './Fruit'

function Splash({ flavor }) {
  return (
    <svg className="splash" viewBox="0 0 800 520" aria-hidden="true">
      <defs>
        <linearGradient id="splash" x2="1" y2="1">
          <stop stopColor={flavor.glow} /><stop offset=".55" stopColor={flavor.liquid} /><stop offset="1" stopColor={flavor.accent} stopOpacity=".75" />
        </linearGradient>
      </defs>
      <g fill="url(#splash)">
        <path d="M60 150C130 170 170 120 250 128C350 138 372 236 470 246C560 254 590 190 640 150C672 124 706 128 742 96C738 146 704 158 688 190C662 246 700 280 664 342C624 410 540 388 478 414C420 440 372 478 300 452C236 430 246 372 196 340C158 316 116 338 84 372C92 320 130 306 136 264C142 216 88 204 60 150Z" />
        <path d="M250 112C262 70 300 64 312 24C330 66 316 112 284 128C268 134 252 128 250 112Z" />
        <circle cx="96" cy="106" r="17" /><circle cx="58" cy="248" r="11" /><circle cx="134" cy="420" r="15" /><circle cx="738" cy="216" r="19" />
        <circle cx="704" cy="388" r="12" /><circle cx="620" cy="84" r="13" /><circle cx="368" cy="62" r="10" />
      </g>
      <g fill="none" stroke="#fff" strokeLinecap="round" opacity=".6">
        <path d="M112 172C170 176 200 148 250 152C310 158 342 208 376 240" strokeWidth="9" />
        <path d="M618 210C640 178 664 160 692 146" strokeWidth="8" />
        <path d="M212 372C226 420 276 434 318 428" strokeWidth="7" />
        <path d="M88 100A10 10 0 0 1 98 94M729 210A12 12 0 0 1 741 203" strokeWidth="4" />
      </g>
    </svg>
  )
}

export default function Hero({ flavor, onPick, onAdd, moving, onToggleMoving }) {
  // The old color stays underneath while the new one spreads over it.
  const [settled, setSettled] = useState(flavor.bg)

  // The name is split so the bottle can stand in the middle of it.
  const letters = [...flavor.name]
  const half = Math.ceil(letters.length / 2)

  const follow = (e) => {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', ((e.clientX - box.left) / box.width - 0.5).toFixed(3))
    e.currentTarget.style.setProperty('--my', ((e.clientY - box.top) / box.height - 0.5).toFixed(3))
  }

  return (
    <section className="hero" id="top" style={{ backgroundColor: settled }} onPointerMove={follow} data-fly>
      <div key={flavor.id} className="wash" style={{ backgroundColor: flavor.bg }} onAnimationEnd={() => setSettled(flavor.bg)} />

      <div className="wrap hero-grid">
        <h1>You gotta chew.</h1>
        <p className="tagline">Iniinom na, nginunguya pa.</p>

        <div className="stage" key={flavor.id}>
          <div className="layer far"><Splash flavor={flavor} /></div>
          <p className="big-name" aria-hidden="true" style={{ '--half': half }}>
            {[letters.slice(0, half), letters.slice(half)].map((part, side) => (
              <span key={side}>{part.map((c, i) => <b key={i} style={{ '--i': i + side * half }}>{c}</b>)}</span>
            ))}
          </p>
          <div className="layer mid">
            <Bottle flavor={flavor} className="pour" wet />
            {[1, 2, 3, 4].map((n) => <i key={n} className={`drip d${n}`} />)}
          </div>
          <div className="layer near">
            {[1, 2, 3, 4, 5, 6].map((n) => <Fruit key={n} id={flavor.id} className={`float f${n}`} />)}
            {[1, 2, 3, 4].map((n) => <i key={n} className={`cube c${n}`} />)}
          </div>
        </div>

        <div className="hero-left">
          <p>Cold fruit drink, may nata de coco sa loob. The one you open on the way home and finish before you get there.</p>
          <a className="btn ghost" href="#buy">Where to buy</a>
        </div>
        <div className="hero-right">
          <p aria-live={moving ? 'off' : 'polite'}><strong>{flavor.name}.</strong> {flavor.note}</p>
          <button type="button" className="btn" onClick={(e) => onAdd(flavor, 1, e)}>Add to cart, {peso(flavor.price)}</button>
        </div>
      </div>

      <fieldset className="shelf wrap">
        <legend className="sr-only">Pick a flavor</legend>
        {flavors.map((f) => (
          <label key={f.id}>
            <input type="radio" name="flavor" value={f.id} checked={f.id === flavor.id} onChange={() => onPick(f)} />
            <span className="shelf-item"><Bottle flavor={f} small /><b>{f.name}</b></span>
          </label>
        ))}
      </fieldset>

      <button type="button" className="icon-btn motion-btn" onClick={onToggleMoving} aria-label={moving ? 'Pause moving banners' : 'Play moving banners'}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={moving ? 'M8 6V18M16 6V18' : 'M8 5 19 12 8 19Z'} /></svg>
      </button>
    </section>
  )
}
