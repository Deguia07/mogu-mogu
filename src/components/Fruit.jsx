export default function Fruit({ id, className = '' }) {
  return <img className={`fruit ${className}`} src={`/img/fruit-${id}.webp`} alt="" width="110" height="110" decoding="async" draggable="false" />
}
