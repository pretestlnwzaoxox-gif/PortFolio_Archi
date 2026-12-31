import { useSearchParams } from 'react-router'

// Search box and filter, kept in the URL so links can be shared
export default function ListPage({ title, items, options, field, text, children }) {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const type = options.includes(params.get('type')) ? params.get('type') : ''
  const set = (key, value) => setParams((prev) => {
    const next = new URLSearchParams(prev)
    if (value) next.set(key, value)
    else next.delete(key)
    return next
  }, { replace: true })

  const needle = q.trim().toLowerCase()
  const shown = items.filter((i) => (!type || i[field] === type) && text(i).toLowerCase().includes(needle))

  return (
    <section>
      <h1 className="sr">{title}</h1>
      <div className="tools">
        <input id="search" type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder={`Search ${title.toLowerCase()}`} aria-label={`Search ${title.toLowerCase()}`} />
        <select id="type" value={type} onChange={(e) => set('type', e.target.value)} aria-label="Filter">
          <option value="">All</option>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <p className="sr" role="status">{shown.length} found</p>
      {shown.length > 0
        ? children(shown)
        : <p className="box empty">No {title.toLowerCase()} match. <button type="button" onClick={() => setParams({}, { replace: true })}>Clear filters</button></p>}
    </section>
  )
}
