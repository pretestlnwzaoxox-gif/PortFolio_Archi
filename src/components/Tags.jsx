export function Sample({ item }) {
  return item.sample ? <span className="tag sample">Sample</span> : null
}

export function Result({ children }) {
  return <span className="tag result">{children}</span>
}
