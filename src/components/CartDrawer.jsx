import { useState } from 'react'
import { useCart } from '../cart/useCart'
import { peso, themeOf } from '../data/flavors'
import Bottle from './Bottle'
import Dialog from './Dialog'
import Stepper from './Stepper'

function CartItems({ onCheckout, onBrowse }) {
  const { items, total, setQty } = useCart()

  if (items.length === 0) {
    return (
      <div className="panel-center">
        <h2>Your cart is empty</h2>
        <p>Pick a flavor and it will show up here.</p>
        <button type="button" className="btn" onClick={onBrowse}>Browse flavors</button>
      </div>
    )
  }

  return (
    <>
      <h2>Your cart</h2>
      <ul className="cart-list">
        {items.map((i) => (
          <li key={i.id} style={themeOf(i)}>
            <div className="thumb"><Bottle flavor={i} small /></div>
            <div>
              <h3>{i.name}</h3>
              <Stepper qty={i.qty} onChange={(q) => setQty(i.id, q)} name={i.name} />
            </div>
            <div className="cart-end">
              <strong>{peso(i.price * i.qty)}</strong>
              <button type="button" className="link" onClick={() => setQty(i.id, 0)} aria-label={`Remove ${i.name}`}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="panel-foot">
        <p className="total"><span>Total</span><strong>{peso(total)}</strong></p>
        <button type="button" className="btn" onClick={onCheckout}>Check out</button>
      </div>
    </>
  )
}

function Checkout({ onBack, onDone }) {
  const { count, total, clear } = useCart()

  // Connect a real order service here. Until then nothing typed leaves this page.
  const submit = (e) => {
    e.preventDefault()
    const name = new FormData(e.currentTarget).get('name').trim()
    onDone({ name, count, total, ref: `MOGU-${Date.now().toString(36).toUpperCase()}` })
    clear()
  }

  return (
    <form className="checkout" onSubmit={submit}>
      <h2>Delivery details</h2>
      <p className="notice">This is a demo checkout. No payment is taken and nothing will be delivered.</p>
      <label>Full name
        <input name="name" autoComplete="name" required pattern=".*\S.*" title="Enter your name" />
      </label>
      <label>Mobile number
        <input name="mobile" type="tel" autoComplete="tel" placeholder="09171234567" required pattern="(09|\+639)[0-9]{9}" title="Use 09171234567 or +639171234567" />
      </label>
      <label>Address
        <input name="address" autoComplete="street-address" placeholder="House no., street, barangay" required pattern=".*\S.*" title="Enter your address" />
      </label>
      <label>City or municipality
        <input name="city" autoComplete="address-level2" required pattern=".*\S.*" title="Enter your city or municipality" />
      </label>
      <div className="panel-foot">
        <p className="total"><span>Cash on delivery</span><strong>{peso(total)}</strong></p>
        <button type="submit" className="btn">Place demo order</button>
        <button type="button" className="link" onClick={onBack}>Back to cart</button>
      </div>
    </form>
  )
}

function Steps({ onClose }) {
  const [checkout, setCheckout] = useState(false)
  const [order, setOrder] = useState(null)

  const browse = () => {
    onClose()
    // Wait for the dialog to close and release the page scroll.
    setTimeout(() => document.getElementById('flavors').scrollIntoView(), 50)
  }

  if (order) {
    return (
      <div className="panel-center" role="status">
        <h2>Salamat, {order.name}!</h2>
        <p>Demo order <strong>{order.ref}</strong> is complete: {order.count} {order.count === 1 ? 'bottle' : 'bottles'}, {peso(order.total)}.</p>
        <p>No payment was taken and nothing will be delivered.</p>
        <button type="button" className="btn" onClick={onClose}>Back to the site</button>
      </div>
    )
  }
  return checkout
    ? <Checkout onBack={() => setCheckout(false)} onDone={setOrder} />
    : <CartItems onCheckout={() => setCheckout(true)} onBrowse={browse} />
}

export default function CartDrawer({ open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} label="Cart" className="drawer">
      <Steps onClose={onClose} />
    </Dialog>
  )
}
