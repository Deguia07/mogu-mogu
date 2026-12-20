import { flavors, peso, themeOf } from '../data/flavors'
import Bottle from './Bottle'
import Fruit from './Fruit'

export default function Flavors({ onAdd, onDetails }) {
  return (
    <section className="section wrap" id="flavors">
      <div className="section-head">
        <h2>Six flavors, one chewy habit</h2>
        <p>Same nata, very different moods. Everybody has a favorite and everybody is sure they are right.</p>
      </div>
      <ul className="grid">
        {flavors.map((f) => (
          <li key={f.id} className="card" data-fly style={themeOf(f)}>
            <button type="button" className="card-art" onClick={() => onDetails(f)} aria-label={`View ${f.name}`}>
              <Fruit id={f.id} />
              <Fruit id={f.id} className="left-fruit" />
              <Bottle flavor={f} />
            </button>
            <div className="card-text">
              <h3>{f.name}</h3>
              <span className="price">{peso(f.price)}</span>
              <p>{f.note}</p>
            </div>
            <div className="card-actions">
              <button type="button" className="btn small" onClick={(e) => onAdd(f, 1, e)} aria-label={`Add to cart: ${f.name}`}>Add to cart</button>
              <button type="button" className="btn small ghost" onClick={() => onDetails(f)} aria-label={`Details: ${f.name}`}>Details</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
