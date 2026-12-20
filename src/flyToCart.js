// Sends a copy of the clicked bottle into the cart button.
export function flyToCart(bottle) {
  const cart = document.getElementById('cart-button')
  if (!bottle || !cart || matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const from = bottle.getBoundingClientRect()
  const to = cart.getBoundingClientRect()
  const copy = bottle.cloneNode(true)
  copy.setAttribute('class', 'flying')
  copy.setAttribute('aria-hidden', 'true')
  copy.removeAttribute('role')
  Object.assign(copy.style, {
    left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`,
  })
  document.body.append(copy)

  const x = to.left + to.width / 2 - (from.left + from.width / 2)
  const y = to.top + to.height / 2 - (from.top + from.height / 2)
  const flight = copy.animate(
    [
      { transform: 'none', opacity: 1 },
      { transform: `translate(${x * 0.45}px, ${y * 0.45 - 70}px) rotate(-14deg) scale(.6)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${x}px, ${y}px) rotate(20deg) scale(.08)`, opacity: 0.5 },
    ],
    { duration: 750, easing: 'cubic-bezier(.45, .05, .4, 1)' },
  )
  flight.onfinish = () => {
    copy.remove()
    cart.animate([{ scale: 1 }, { scale: 1.14, rotate: '-3deg' }, { scale: 1 }], { duration: 320, easing: 'ease-out' })
  }
  flight.oncancel = () => copy.remove()
}
