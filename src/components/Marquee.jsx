import { useEffect, useRef } from 'react'

// A banner that loops forever and speeds up while the page is being scrolled.
export default function Marquee({ children, moving, reverse = false, seconds = 40, className = '' }) {
  const track = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const loop = track.current.animate(
      { transform: ['translateX(0)', 'translateX(-50%)'] },
      { duration: seconds * 1000, iterations: Infinity, direction: reverse ? 'reverse' : 'normal' },
    )
    if (!moving) loop.pause()

    let last = scrollY
    let calm
    const rush = () => {
      loop.updatePlaybackRate(1 + Math.min(5, Math.abs(scrollY - last) / 14))
      last = scrollY
      clearTimeout(calm)
      calm = setTimeout(() => loop.updatePlaybackRate(1), 160)
    }
    const box = track.current.parentElement
    const stop = () => loop.pause()
    const go = () => moving && loop.play()

    addEventListener('scroll', rush, { passive: true })
    box.addEventListener('pointerenter', stop)
    box.addEventListener('pointerleave', go)
    box.addEventListener('focusin', stop)
    box.addEventListener('focusout', go)
    return () => {
      loop.cancel()
      clearTimeout(calm)
      removeEventListener('scroll', rush)
      box.removeEventListener('pointerenter', stop)
      box.removeEventListener('pointerleave', go)
      box.removeEventListener('focusin', stop)
      box.removeEventListener('focusout', go)
    }
  }, [moving, reverse, seconds])

  return (
    <div className={`marquee ${className}`}>
      <div className="marquee-track" ref={track}>
        <div className="marquee-half">{children}</div>
        <div className="marquee-half" aria-hidden="true" inert>{children}</div>
      </div>
    </div>
  )
}
