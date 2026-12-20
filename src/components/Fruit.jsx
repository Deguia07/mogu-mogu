import { useId } from 'react'

const GRAPES = [[38, 34], [56, 32], [72, 40], [30, 50], [48, 50], [65, 56], [40, 66], [57, 70], [48, 84]]
const SEEDS = [[36, 46], [50, 42], [64, 46], [30, 58], [43, 58], [57, 58], [69, 58], [38, 70], [50, 71], [62, 70], [46, 82], [55, 82]]
const BUMPS = Array.from({ length: 46 }, (_, i) => {
  const angle = i * 2.4
  const r = Math.sqrt(i / 46) * 34
  return [50 + Math.cos(angle) * r, 54 + Math.sin(angle) * r]
})

function Leaf({ d, id }) {
  return <path d={d} fill={`url(#${id}leaf)`} />
}

const shapes = {
  mango: (id) => (
    <>
      <path d="M70 18C94 26 99 54 82 74C65 94 34 99 14 87C3 80 6 70 17 65C32 58 33 42 44 28C51 19 60 14 70 18Z" fill={`url(#${id}m)`} />
      <path d="M70 18C94 26 99 54 82 74C70 88 52 94 36 94C66 84 86 54 70 18Z" fill="#e5482d" opacity=".34" />
      <path d="M40 54C44 44 48 36 57 30" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".5" fill="none" />
      <path d="M70 19C70 13 72 9 75 6" stroke="#6b4423" strokeWidth="4" strokeLinecap="round" fill="none" />
      <Leaf id={id} d="M72 12C58 -4 36 0 28 8C40 20 58 22 72 12Z" />
    </>
  ),
  lychee: (id) => (
    <>
      <circle cx="50" cy="54" r="38" fill={`url(#${id}l)`} />
      {BUMPS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.1" fill={i % 3 ? '#8f1532' : '#ff8d9c'} opacity=".42" />)}
      <path d="M50 18V6" stroke="#6b4423" strokeWidth="4" strokeLinecap="round" />
      <Leaf id={id} d="M50 14C60 0 78 2 86 10C74 22 60 22 50 14Z" />
      <ellipse cx="36" cy="38" rx="10" ry="6" fill="#fff" opacity=".4" transform="rotate(-35 36 38)" />
    </>
  ),
  strawberry: (id) => (
    <>
      <path d="M50 96C34 90 14 62 17 42C20 26 38 24 50 30C62 24 80 26 83 42C86 62 66 90 50 96Z" fill={`url(#${id}s)`} />
      {SEEDS.map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="1.7" ry="2.7" fill="#ffe08a" />)}
      <path d="M26 46C27 38 32 35 38 34" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".45" fill="none" />
      <Leaf id={id} d="M50 30C40 40 32 38 24 34C32 30 34 24 30 16C40 16 46 18 49 24C49 16 51 10 55 6C57 12 56 18 54 24C60 18 66 16 74 18C68 24 70 30 78 34C68 40 58 38 50 30Z" />
    </>
  ),
  grape: (id) => (
    <>
      <path d="M52 28C52 18 54 12 60 6" stroke="#6b4423" strokeWidth="4" strokeLinecap="round" fill="none" />
      <Leaf id={id} d="M54 18C40 4 24 6 16 14C28 28 44 28 54 18Z" />
      {GRAPES.map(([x, y]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="12" fill={`url(#${id}g)`} />
          <ellipse cx={x - 4} cy={y - 5} rx="3.4" ry="2.2" fill="#fff" opacity=".6" />
        </g>
      ))}
    </>
  ),
  coconut: (id) => (
    <>
      <circle cx="50" cy="52" r="43" fill={`url(#${id}c)`} />
      <path d="M12 38l-7-3M9 56l-7 2M18 78l-6 5M88 38l7-4M91 58l7 2M80 80l6 5M34 92l-3 6M64 93l3 6" stroke="#6b4423" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="52" r="36" fill="#fff" />
      <circle cx="50" cy="52" r="26" fill={`url(#${id}w)`} />
      <path d="M33 60A18 14 0 0 0 67 60" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".8" />
    </>
  ),
  melon: (id) => (
    <>
      <path d="M4 36C10 74 32 94 52 94C74 94 92 72 96 36Z" fill="#5f8f2a" />
      <path d="M10 36C16 69 34 87 52 87C71 87 85 68 90 36Z" fill="#e6f3b4" />
      <path d="M14 36C20 65 36 81 52 81C69 81 81 64 86 36Z" fill={`url(#${id}n)`} />
      <path d="M32 36C35 50 43 57 51 57C59 57 66 49 69 36Z" fill="#f6df8e" />
      {[[42, 42], [51, 49], [60, 42], [50, 40]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="2" ry="3.6" fill="#c99b3f" />)}
      <path d="M4 36H96" stroke="#fff" strokeWidth="3" opacity=".5" />
    </>
  ),
}

// Decorative fruit drawings, also used as the picture on each bottle label.
export default function Fruit({ id: fruit, ...props }) {
  const id = useId()
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" overflow="visible" {...props}>
      <defs>
        <linearGradient id={`${id}leaf`} x2="1" y2="1"><stop stopColor="#8cc63f" /><stop offset="1" stopColor="#2f6b22" /></linearGradient>
        <linearGradient id={`${id}m`} x1=".1" y1=".2" x2=".9" y2=".9"><stop stopColor="#ffe25a" /><stop offset=".55" stopColor="#ffb01f" /><stop offset="1" stopColor="#ee6c1c" /></linearGradient>
        <radialGradient id={`${id}l`} cx=".35" cy=".3" r=".8"><stop stopColor="#ff8f9c" /><stop offset=".5" stopColor="#dc3f5c" /><stop offset="1" stopColor="#8a1434" /></radialGradient>
        <radialGradient id={`${id}s`} cx=".35" cy=".25" r=".9"><stop stopColor="#ff6b6b" /><stop offset=".5" stopColor="#e3263f" /><stop offset="1" stopColor="#960c26" /></radialGradient>
        <radialGradient id={`${id}g`} cx=".35" cy=".3" r=".8"><stop stopColor="#b58cec" /><stop offset=".5" stopColor="#7436bd" /><stop offset="1" stopColor="#38136e" /></radialGradient>
        <radialGradient id={`${id}c`}><stop offset=".7" stopColor="#8a5a34" /><stop offset="1" stopColor="#4f2f18" /></radialGradient>
        <radialGradient id={`${id}w`} cx=".5" cy=".7" r=".7"><stop stopColor="#f2fbfb" /><stop offset="1" stopColor="#b5d3d6" /></radialGradient>
        <linearGradient id={`${id}n`} x2="0" y2="1"><stop stopColor="#e4f0a0" /><stop offset="1" stopColor="#a9d05a" /></linearGradient>
      </defs>
      {shapes[fruit]?.(id)}
    </svg>
  )
}
