import { useEffect, useRef } from 'react'

// A slow looping banner. It only runs while it is on screen.
export default function Marquee({ children, moving, reverse = false, seconds = 40, className = '' }) {
  const track = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const loop = track.current.animate(
      { transform: ['translateX(0)', 'translateX(-50%)'] },
      { duration: seconds * 1000, iterations: Infinity, direction: reverse ? 'reverse' : 'normal' },
    )
    loop.pause()

    let visible = false
    const box = track.current.parentElement
    const stop = () => loop.pause()
    const go = () => moving && visible && loop.play()
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) go()
      else stop()
    })

    watcher.observe(box)
    box.addEventListener('pointerenter', stop)
    box.addEventListener('pointerleave', go)
    box.addEventListener('focusin', stop)
    box.addEventListener('focusout', go)
    return () => {
      loop.cancel()
      watcher.disconnect()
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
