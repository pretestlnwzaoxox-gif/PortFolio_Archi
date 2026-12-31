import Scene from './Scene.jsx'

// A real photo if there is one, otherwise a drawing
export default function Cover({ item, eager = false }) {
  const label = `Illustration of ${item.title}`
  return item.image
    ? <img src={item.image} alt={label} loading={eager ? 'eager' : 'lazy'} />
    : <Scene name={item.scene} label={label} />
}
