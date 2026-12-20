import { mapLink, online, quickStops, supermarkets } from '../data/stores'
import { flavors } from '../data/flavors'
import Marquee from './Marquee'

const FAQS = [
  ['What are the chewy bits?', 'They are nata de coco: soft, springy cubes made by fermenting coconut water. They are meant to be chewed, not swallowed whole.'],
  ['Is it fizzy?', 'No. Mogu Mogu is a still drink, so you can shake it gently before opening to spread the nata around.'],
  ['What is the best way to drink it?', 'Chilled, straight from the bottle. If you pour it in a glass, use a wide straw so the cubes can get through.'],
  ['Can kids have it?', 'The cubes need proper chewing, so stay with young children while they drink. Check the label for sugar and ingredients.'],
]

export function Nata() {
  return (
    <section className="nata" id="nata">
      <div className="wrap nata-grid">
        <div>
          <h2>The chewy part started here.</h2>
          <p className="lead">
            In 1949, Filipino chemist Teódula Kalaw África worked out how to turn coconut water into
            nata. It was a stand-in for nata de piña, because we had a lot more coconuts than pineapples.
          </p>
          <p className="lead">
            The coconut water is left to ferment until it sets into a thick, clear sheet. That gets
            washed, cut into cubes, and ends up in halo-halo, fruit salad and this bottle.
          </p>
        </div>
        <ol className="steps">
          <li><h3>Chill</h3><p>Put it in the ref, or bury it in ice for the beach.</p></li>
          <li><h3>Shake</h3><p>A gentle tumble lifts the cubes from the bottom.</p></li>
          <li><h3>Chew</h3><p>Take a sip, catch some nata, and chew before you swallow.</p></li>
        </ol>
      </div>
    </section>
  )
}

function StoreRow({ stores, shift = 0, ...marquee }) {
  return (
    <Marquee {...marquee}>
      {stores.map((s, i) => {
        const f = flavors[(i + shift) % flavors.length]
        return (
          <a key={s} className="store" href={mapLink(s)} target="_blank" rel="noreferrer" style={{ '--store': f.bg, '--store-ink': f.ink }}>{s}</a>
        )
      })}
    </Marquee>
  )
}

export function Buy({ moving }) {
  return (
    <section className="buy" id="buy">
      <div className="wrap">
        <div className="section-head">
          <h2>Meron diyan sa kanto</h2>
          <p>Tap a store to find the branch nearest you.</p>
        </div>
        <h3>Convenience and drug stores</h3>
      </div>
      <StoreRow stores={[...quickStops]} moving={moving} seconds={50} />
      <div className="wrap"><h3>Supermarkets</h3></div>
      <StoreRow stores={supermarkets} shift={3} moving={moving} seconds={85} reverse />
      <div className="wrap">
        <div className="online">
          <p>Or have it delivered:</p>
          {online.map(([name, href]) => (
            <a key={name} className="btn small" href={href} target="_blank" rel="noreferrer">{name}</a>
          ))}
        </div>
        <p className="fine">
          Store partners from the <a href="https://mogumogumanila.com/where-to-buy/" target="_blank" rel="noreferrer">Mogu Mogu Manila</a> list.
          Flavors and stock depend on the branch.
        </p>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section className="section wrap faq" id="faq">
      <h2>Mga tanong</h2>
      <div>
        {FAQS.map(([q, a]) => (
          <details key={q} name="faq">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer-mark">mogu mogu</p>
        <div className="footer-row">
          <p>Nguya muna bago lunok.</p>
          <a href="#top">Back to top</a>
        </div>
        <p className="fine">Demo website. Mogu Mogu is a trademark of its owner. Bottles shown are illustrations, and prices may differ in stores.</p>
      </div>
    </footer>
  )
}
