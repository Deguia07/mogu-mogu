import { useId } from 'react'
import Fruit from './Fruit'

const BODY =
  'M78 62H162V92C162 106 222 122 226 188V256C226 262 230 264 230 272V290C230 298 226 300 226 308V492C226 498 230 500 230 508V532Q230 550 212 550H28Q10 550 10 532V508C10 500 14 498 14 492V308C14 300 10 298 10 290V272C10 264 14 262 14 256V188C18 122 78 106 78 92Z'
const LABEL = 'M0 110Q120 96 240 110V250Q120 266 0 250Z'
const PANELS = [[22, 34], [82, 76], [184, 34]]

// Nata cubes: x, y, size, rotation
const CUBES = [
  [26, 274, 17, 12], [66, 268, 15, -20], [104, 276, 18, 8], [146, 269, 16, 28], [190, 275, 17, -14],
  [28, 330, 16, 24], [94, 326, 19, -12], [128, 342, 17, 30], [192, 336, 16, 10], [30, 374, 18, -18], [100, 378, 18, 20],
  [132, 392, 16, -26], [190, 384, 18, 16], [26, 424, 17, 30], [92, 426, 20, -8], [126, 440, 18, 14], [192, 432, 16, -22],
  [32, 468, 18, -10], [104, 470, 17, 26], [188, 472, 19, 8], [60, 340, 14, 12], [164, 358, 14, -18], [62, 412, 14, -24], [164, 428, 14, 20],
  [22, 512, 20, 14], [52, 522, 18, -20], [82, 510, 20, 24], [112, 522, 19, -8], [142, 511, 20, 18], [172, 522, 18, -26], [198, 512, 18, 10],
]
const DROPS = [
  [38, 172, 3], [60, 136, 2.2], [196, 160, 3.4], [174, 128, 2.2], [210, 214, 2.8], [24, 226, 3], [40, 290, 4], [72, 304, 2.6], [120, 296, 3],
  [168, 290, 2.4], [212, 298, 3.6], [72, 366, 3.4], [168, 340, 3], [214, 372, 2.4], [20, 396, 2.6], [70, 452, 2.6], [170, 464, 4], [118, 500, 3],
  [46, 500, 3.4], [206, 504, 2.6], [92, 82, 2], [148, 86, 2.4],
]

export default function Bottle({ flavor, className = '', small = false, wet = false }) {
  const id = useId()
  const url = (name) => `url(#${id}${name})`
  const alt = `Mogu Mogu ${flavor.name} bottle`

  // Put a photo in public/ and add image: '/mango.png' to a flavor to use it instead of the drawing.
  if (flavor.image) return <img className={`bottle ${className}`} src={flavor.image} alt={alt} />

  return (
    <svg className={`bottle ${className}`} viewBox="0 0 240 564" role="img" aria-label={alt}>
      <defs>
        <clipPath id={`${id}body`}><path d={BODY} /></clipPath>
        <clipPath id={`${id}label`}><path d={LABEL} /></clipPath>
        <filter id={`${id}blur`} x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="3" /></filter>
        <filter id={`${id}soft`} x="-40%" y="-20%" width="180%" height="140%"><feGaussianBlur stdDeviation="1.6" /></filter>
        <linearGradient id={`${id}liquid`} x2="0" y2="1">
          <stop stopColor={flavor.glow} /><stop offset=".6" stopColor={flavor.liquid} /><stop offset="1" stopColor={flavor.liquid} />
        </linearGradient>
        <radialGradient id={`${id}shine`}>
          <stop stopColor={flavor.glow} stopOpacity=".85" /><stop offset="1" stopColor={flavor.glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}cube`} x2="1" y2="1">
          <stop stopColor="#fff" stopOpacity=".85" /><stop offset=".55" stopColor="#fff" stopOpacity=".28" /><stop offset="1" stopColor="#fff" stopOpacity=".5" />
        </linearGradient>
        <linearGradient id={`${id}light`}>
          <stop stopColor={flavor.ink} stopOpacity=".42" /><stop offset=".06" stopColor={flavor.ink} stopOpacity=".1" />
          <stop offset=".13" stopColor="#fff" stopOpacity=".4" /><stop offset=".24" stopColor="#fff" stopOpacity=".04" />
          <stop offset=".62" stopColor={flavor.ink} stopOpacity="0" /><stop offset=".89" stopColor={flavor.ink} stopOpacity=".26" />
          <stop offset=".95" stopColor="#fff" stopOpacity=".24" /><stop offset="1" stopColor={flavor.ink} stopOpacity=".42" />
        </linearGradient>
        <linearGradient id={`${id}cap`}>
          <stop stopColor="#a9b0b6" /><stop offset=".2" stopColor="#fff" /><stop offset=".6" stopColor="#f1f3f4" /><stop offset="1" stopColor="#98a0a7" />
        </linearGradient>
        <linearGradient id={`${id}panel`}>
          <stop stopColor={flavor.ink} stopOpacity=".3" /><stop offset=".18" stopColor={flavor.ink} stopOpacity=".04" />
          <stop offset=".8" stopColor="#fff" stopOpacity=".1" /><stop offset="1" stopColor="#fff" stopOpacity=".6" />
        </linearGradient>
        <radialGradient id={`${id}drop`} cx=".4" cy=".75" r=".7">
          <stop stopColor="#fff" stopOpacity=".85" /><stop offset="1" stopColor="#fff" stopOpacity=".12" />
        </radialGradient>
      </defs>

      <ellipse cx="122" cy="551" rx="104" ry="8" fill={flavor.ink} opacity=".4" filter={url('blur')} />

      <g clipPath={url('body')}>
        <rect width="240" height="564" fill="#fff" opacity=".65" />
        <path d="M0 82Q120 88 240 82V564H0Z" fill={url('liquid')} />
        <ellipse cx="120" cy="84" rx="42" ry="3.5" fill="#fff" opacity=".55" />
        <ellipse cx="112" cy="400" rx="92" ry="130" fill={url('shine')} />

        {CUBES.map(([x, y, s, r]) => (
          <g key={`${x}-${y}`} transform={`rotate(${r} ${x + s / 2} ${y + s / 2})`}>
            <rect x={x} y={y} width={s} height={s} rx={s * 0.24} fill={url('cube')} stroke={flavor.ink} strokeOpacity=".07" />
            <path d={`M${x + s * 0.24} ${y + s * 0.2}H${x + s * 0.66}`} stroke="#fff" strokeWidth={s * 0.1} strokeLinecap="round" opacity=".85" />
          </g>
        ))}

        {/* Molded grips */}
        {PANELS.map(([x, w]) => (
          <g key={x}>
            <rect x={x} y="318" width={w} height="168" rx={Math.min(22, w / 2)} fill={url('panel')} stroke="#fff" strokeOpacity=".55" strokeWidth="2.5" />
            <rect x={x - 2.5} y="315.5" width={w + 5} height="173" rx={Math.min(24, w / 2 + 2)} fill="none" stroke={flavor.ink} strokeOpacity=".16" strokeWidth="2" />
          </g>
        ))}
        <path d="M100 340V462" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".45" filter={url('soft')} />
        <path d="M10 298Q120 312 230 298M10 500Q120 514 230 500" stroke={flavor.ink} strokeOpacity=".2" strokeWidth="3" fill="none" />
        <path d="M10 302Q120 316 230 302M10 504Q120 518 230 504" stroke="#fff" strokeOpacity=".5" strokeWidth="2" fill="none" />

        <g clipPath={url('label')}>
          <rect y="90" width="240" height="180" fill="#fff" />
          <path d="M0 196C34 180 58 180 90 194S160 214 240 184V270H0Z" fill={flavor.accent} />
          {[[20, 182, 4], [44, 176, 2.6], [112, 192, 3], [138, 198, 4.4], [168, 194, 2.6], [196, 186, 4], [216, 176, 2.4]].map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} fill={flavor.accent} />
          ))}
          <Fruit id={flavor.id} x="34" y="176" width="66" height="66" />
          <g fontFamily="'Bagel Fat One', sans-serif" textAnchor="middle">
            <text x="120" y="164" fontSize="33" fill={flavor.accent}>mogu mogu</text>
            <text x="160" y="226" fontSize={flavor.name.length > 8 ? 19 : 23} fill="#fff">{flavor.name}</text>
          </g>
          <text x="160" y="240" fontSize="8.5" textAnchor="middle" fill="#fff" fontFamily="Figtree, sans-serif" fontWeight="600">with nata de coco, 320 ml</text>
        </g>
        <path d="M0 250Q120 266 240 250" stroke={flavor.ink} strokeOpacity=".28" strokeWidth="2" fill="none" />

        <rect width="240" height="564" fill={url('light')} />
        <path d="M34 190C38 152 60 132 86 118" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" opacity=".85" filter={url('soft')} />
        <path d="M28 276V288M28 516V534" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".75" filter={url('soft')} />
      </g>
      <path d={BODY} fill="none" stroke={flavor.ink} strokeOpacity=".2" strokeWidth="1.5" />

      {wet && !small && DROPS.map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <ellipse cx={x} cy={y} rx={r} ry={r * 1.25} fill={url('drop')} stroke={flavor.ink} strokeOpacity=".25" strokeWidth=".6" />
          <circle cx={x - r * 0.3} cy={y - r * 0.45} r={r * 0.3} fill="#fff" />
        </g>
      ))}

      <rect x="70" y="63" width="100" height="7" rx="3.5" fill={url('cap')} stroke="#77808a" strokeOpacity=".4" />
      <path d="M68 18Q68 8 80 8H160Q172 8 172 18V58Q120 64 68 58Z" fill={url('cap')} />
      <path d={Array.from({ length: 21 }, (_, i) => `M${74 + i * 4.6} 22V56`).join('')} stroke="#77808a" strokeOpacity=".28" strokeWidth="1.4" />
      <path d="M78 13H162" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
