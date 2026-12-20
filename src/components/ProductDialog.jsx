import { useState } from 'react'
import { peso, themeOf } from '../data/flavors'
import Bottle from './Bottle'
import Dialog from './Dialog'
import Stepper from './Stepper'

function Product({ flavor, onAdd }) {
  const [qty, setQty] = useState(1)
  return (
    <div className="product" data-fly>
      <div className="product-art"><Bottle flavor={flavor} /></div>
      <div className="product-info">
        <h2>{flavor.name}</h2>
        <p className="price">{peso(flavor.price)} <small>/ 320 ml bottle</small></p>
        <p>{flavor.about}</p>
        <p>Goes with {flavor.pair}.</p>
        <Stepper qty={qty} onChange={setQty} name={flavor.name} />
        <button type="button" className="btn" onClick={(e) => onAdd(flavor, qty, e)}>
          Add {qty} for {peso(flavor.price * qty)}
        </button>
      </div>
    </div>
  )
}

export default function ProductDialog({ flavor, onClose, onAdd }) {
  return (
    <Dialog
      open={!!flavor}
      onClose={onClose}
      label={flavor ? `${flavor.name} details` : 'Flavor details'}
      className="modal"
      style={flavor ? themeOf(flavor) : undefined}
    >
      {flavor && <Product flavor={flavor} onAdd={onAdd} />}
    </Dialog>
  )
}
