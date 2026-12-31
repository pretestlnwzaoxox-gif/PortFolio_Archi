import { useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router'
import { profile } from '../data/profile.js'
import { certificateTypes } from '../data/certificates.js'
import { allCertificates, allCompetitions, find, formatDate } from '../data/index.js'
import Certificate from '../components/Certificate.jsx'
import ListPage from '../components/ListPage.jsx'
import { Sample } from '../components/Tags.jsx'

export default function Certificates() {
  const [params, setParams] = useSearchParams()
  const open = find(allCertificates, params.get('view'))
  const view = (slug) => setParams((prev) => {
    const next = new URLSearchParams(prev)
    if (slug) next.set('view', slug)
    else next.delete('view')
    return next
  }, { replace: true })

  return (
    <>
      <title>{`Certificates – ${profile.name}`}</title>
      <ListPage title="Certificates" items={allCertificates} options={certificateTypes} field="type" text={(c) => `${c.title} ${c.issuer}`}>
        {(shown) => (
          <ul className="certs">
            {shown.map((c) => (
              <li key={c.slug} className="box">
                <div className="cert"><Certificate cert={c} /></div>
                <div className="body">
                  <h2><button type="button" className="cover-link" onClick={() => view(c.slug)}>{c.title}</button></h2>
                  <p className="meta"><span className="tag">{c.type}</span><Sample item={c} /><span>{c.issuer}</span><span>{formatDate(c.date)}</span></p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </ListPage>
      {open && <Viewer key={open.slug} cert={open} onClose={() => view(null)} />}
    </>
  )
}

function Viewer({ cert, onClose }) {
  const ref = useRef(null)
  const contest = find(allCompetitions, cert.competition)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={cert.title}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="viewer">
        <div className="bar"><h2>{cert.title}</h2><button type="button" className="button" onClick={onClose}>Close</button></div>
        <div className="cert"><Certificate cert={cert} full /></div>
        <p className="meta"><Sample item={cert} /><span>{cert.issuer}</span><span>{formatDate(cert.date)}</span></p>
        <p className="actions">
          {cert.file && <a href={cert.file} target="_blank" rel="noreferrer">Open full file</a>}
          {cert.url && <a href={cert.url} target="_blank" rel="noreferrer">Verify with issuer</a>}
          {contest && <Link to={contest.to}>View competition details</Link>}
        </p>
      </div>
    </dialog>
  )
}
