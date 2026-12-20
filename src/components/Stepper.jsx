import { MAX_QTY } from '../cart/useCart'

export default function Stepper({ qty, onChange, name }) {
  return (
    <div className="stepper" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" aria-label={`One less ${name}`} disabled={qty <= 1} onClick={() => onChange(qty - 1)}>−</button>
      <output>{qty}</output>
      <button type="button" aria-label={`One more ${name}`} disabled={qty >= MAX_QTY} onClick={() => onChange(qty + 1)}>+</button>
    </div>
  )
}
