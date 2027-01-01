import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { activity, formatDate } from '../data/index.js'
import Icon from './Icon.jsx'

const pages = [
  { title: 'Overview', to: '/', kind: 'overview' },
  { title: 'All projects', to: '/projects', kind: 'project' },
  { title: 'All competitions', to: '/competitions', kind: 'competition' },
  { title: 'All certificates', to: '/certificates', kind: 'certificate' },
]
const entries = [...pages, ...activity]
const haystack = (e) => [e.title, e.kind, e.summary, e.category, e.result, e.issuer, ...(e.tags ?? []), ...(e.stack ?? [])].join(' ').toLowerCase()

// Quick search across the whole site (Cmd/Ctrl + K)
export default function Palette({ onClose }) {
  const dialog = useRef(null)
  const list = useRef(null)
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const results = entries.filter((e) => words.every((w) => haystack(e).includes(w)))

  useEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => {
    list.current?.children[index]?.scrollIntoView({ block: 'nearest' })
  }, [index])

  const open = (entry) => {
    if (!entry) return
    onClose()
    navigate(entry.to)
  }
  const onKeyDown = (e) => {
    if (e.nativeEvent.isComposing) return
    if (e.key === 'Enter') { e.preventDefault(); open(results[index]) }
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (step && results.length) {
      e.preventDefault()
      setIndex((index + step + results.length) % results.length)
    }
  }

  return (
    <dialog
      ref={dialog}
      className="palette"
      aria-label="Quick search"
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <input
        id="quick-search"
        autoFocus
        autoComplete="off"
        role="combobox"
        aria-expanded="true"
        aria-controls="quick-results"
        aria-activedescendant={results.length ? `quick-${index}` : undefined}
        aria-label="Search projects, competitions and certificates"
        placeholder="Search projects, competitions, certificates"
        value={query}
        onChange={(e) => { setQuery(e.target.value); setIndex(0) }}
        onKeyDown={onKeyDown}
      />
      <ul id="quick-results" role="listbox" aria-label="Results" ref={list}>
        {results.map((r, i) => (
          <li key={r.to} id={`quick-${i}`} role="option" aria-selected={i === index} onMouseMove={() => setIndex(i)} onClick={() => open(r)}>
            <Icon name={r.kind} /><span>{r.title}</span>{r.date && <time>{formatDate(r.date)}</time>}
          </li>
        ))}
      </ul>
      {results.length === 0 && <p>Nothing matches “{query}”.</p>}
    </dialog>
  )
}
