import { useState } from 'react'
import { flavors, peso, themeOf } from '../data/flavors'
import Bottle from './Bottle'
import Fruit from './Fruit'

const PACK_SIZE = 6

export function Pack({ onAddPack }) {
  const [pack, setPack] = useState([])
  const full = pack.length === PACK_SIZE
  const total = pack.reduce((sum, f) => sum + f.price, 0)

  const surprise = () =>
    setPack(Array.from({ length: PACK_SIZE }, () => flavors[Math.floor(Math.random() * flavors.length)]))

  return (
    <section className="pack" id="pack">
      <div className="wrap pack-grid">
        <div>
          <h2>Pang-barkada six-pack</h2>
          <p className="lead">
            Someone always wants grape and someone always says &ldquo;kahit ano.&rdquo; Fill the box and
            settle it here. Tap a bottle to take it out.
          </p>
          <div className="pack-buttons">
            {flavors.map((f) => (
              <button key={f.id} type="button" className="chip" disabled={full} onClick={() => setPack([...pack, f])} aria-label={`Put ${f.name} in the box`}>
                <Fruit id={f.id} />{f.name}
              </button>
            ))}
          </div>
          <button type="button" className="link" onClick={surprise}>Kahit ano, surprise me</button>
        </div>
        <div>
          <ul className="crate">
            {Array.from({ length: PACK_SIZE }, (_, i) => {
              const f = pack[i]
              return (
                <li key={i} style={f && themeOf(f)}>
                  {f && (
                    <button type="button" aria-label={`Take out ${f.name}, slot ${i + 1}`} onClick={() => setPack(pack.filter((_, n) => n !== i))}>
                      <Bottle key={f.id} flavor={f} className="drop-in" small />
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="crate-foot">
            <p aria-live="polite">{full ? <>Puno na! <strong>{peso(total)}</strong></> : `${pack.length} of ${PACK_SIZE} bottles`}</p>
            <button type="button" className="btn" disabled={!full} onClick={() => { onAddPack(pack); setPack([]) }}>Add box to cart</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Merienda({ flavor, onPick }) {
  return (
    <section className="section wrap merienda" id="merienda">
      <div className="merienda-art" style={themeOf(flavor)}>
        <Bottle key={flavor.id} flavor={flavor} className="pour" />
        <Fruit key={`${flavor.id}-fruit`} id={flavor.id} className="pop" />
      </div>
      <div>
        <h2>Ano&rsquo;ng ka-merienda?</h2>
        <p className="lead">Our very biased list of what goes with what. Tap one to see it.</p>
        <ul className="pairs">
          {flavors.map((f) => (
            <li key={f.id}>
              <button type="button" aria-pressed={f.id === flavor.id} onClick={() => onPick(f)} style={themeOf(f)}>
                <Fruit id={f.id} />
                <span><strong>{f.name} + {f.pair}</strong><span>{f.pairNote}</span></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const RECIPES = [
  {
    fruit: 'mango', title: 'Mango slush', meta: '1 bottle, about 3 hours in the freezer',
    steps: ['Pour a bottle of mango into a shallow food container.', 'Freeze for an hour, then scrape it with a fork.', 'Scrape again every 45 minutes until it looks like shaved ice.', 'Scoop into a glass. Let the nata thaw for a few minutes so it is soft enough to chew.'],
  },
  {
    fruit: 'coconut', title: 'Coconut gulaman cooler', meta: '2 glasses, 5 minutes',
    steps: ['Divide a cup of cubed gulaman between two glasses.', 'Add ice and pour in a chilled bottle of coconut.', 'Finish with a splash of evaporated milk.'],
  },
  {
    fruit: 'lychee', title: 'Lychee calamansi', meta: '1 glass, 2 minutes',
    steps: ['Squeeze three calamansi over a tall glass of ice.', 'Pour in a chilled bottle of lychee.', 'Stir, then serve with a spoon for the nata.'],
  },
]

export function Recipes() {
  return (
    <section className="section wrap" id="recipes">
      <div className="section-head">
        <h2>When straight from the bottle isn&rsquo;t enough</h2>
      </div>
      <div className="recipes">
        {RECIPES.map((r) => (
          <article key={r.title} style={themeOf(flavors.find((f) => f.id === r.fruit))}>
            <Fruit id={r.fruit} />
            <h3>{r.title}</h3>
            <p className="meta">{r.meta}</p>
            <ol>{r.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          </article>
        ))}
      </div>
    </section>
  )
}
