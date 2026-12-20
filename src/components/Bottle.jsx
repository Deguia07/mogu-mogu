// Pictures live in public/img. To use a real photo, add image: '/mango.png' to a flavor
// in data/flavors.js and put the file in public/.
export default function Bottle({ flavor, className = '', small = false }) {
  return (
    <img
      className={`bottle ${className}`}
      src={flavor.image ?? `/img/bottle-${flavor.id}${small ? '-small' : ''}.webp`}
      alt={small ? '' : `Mogu Mogu ${flavor.name} bottle`}
      width="240"
      height="564"
      decoding="async"
      draggable="false"
    />
  )
}
