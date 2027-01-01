import { Link, useParams } from 'react-router'
import { profile } from '../data/profile.js'
import { allCompetitions, allProjects, find, formatDate } from '../data/index.js'
import Cover from '../components/Cover.jsx'
import Diagram from '../components/Diagram.jsx'
import { Result, Sample } from '../components/Tags.jsx'
import NotFound from './NotFound.jsx'

export default function Project() {
  const { slug } = useParams()
  const item = find(allProjects, slug)
  if (!item) return <NotFound />
  const contests = allCompetitions.filter((c) => c.project === slug)
  const facts = [
    ['Type', item.category],
    ['Role', item.role],
    ['Date', formatDate(item.date)],
    ['Status', item.status],
  ]

  return (
    <article className="wrap detail">
      <title>{`${item.title} – ${profile.name}`}</title>
      <div className="title">
        <p><Link to="/projects">Projects</Link> /</p>
        <h1>{item.title}</h1>
      </div>

      <div className="box main">
        <div className="cover"><Cover item={item} eager /></div>
        <div className="readme">
          <p className="lead">{item.summary}</p>
          <h2>Problem</h2><p>{item.problem}</p>
          <h2>Solution</h2><p>{item.solution}</p>
          <h2>Details</h2><p>{item.detail}</p>
          {item.diagram && <><h2>System diagram</h2><Diagram {...item.diagram} title={item.title} /></>}
          {item.gallery?.length > 0 && (
            <><h2>More images</h2><div className="gallery">{item.gallery.map((g) => <img key={g.src} src={g.src} alt={g.alt} loading="lazy" />)}</div></>
          )}
        </div>
      </div>

      <aside>
        <section>
          <h2>About</h2>
          <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          {(item.repo || item.demo) && (
            <p className="actions">
              {item.repo && <a href={item.repo} target="_blank" rel="noreferrer">Source code</a>}
              {item.demo && <a href={item.demo} target="_blank" rel="noreferrer">Live demo</a>}
            </p>
          )}
        </section>
        <section>
          <h2>Built with</h2>
          <ul className="tags">{item.stack.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
        </section>
        {contests.length > 0 && (
          <section>
            <h2>Competitions</h2>
            <ul className="links">
              {contests.map((c) => (
                <li key={c.slug}><Link to={c.to}>{c.title}</Link><span className="meta"><Result>{c.result}</Result><Sample item={c} /></span></li>
              ))}
            </ul>
          </section>
        )}
      </aside>
    </article>
  )
}
