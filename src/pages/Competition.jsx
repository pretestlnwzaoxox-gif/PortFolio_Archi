import { Link, useParams } from 'react-router'
import { profile } from '../data/profile.js'
import { allCertificates, allCompetitions, allProjects, find, formatDate } from '../data/index.js'
import Certificate from '../components/Certificate.jsx'
import Cover from '../components/Cover.jsx'
import { Result, Sample } from '../components/Tags.jsx'
import NotFound from './NotFound.jsx'

export default function Competition() {
  const { slug } = useParams()
  const item = find(allCompetitions, slug)
  if (!item) return <NotFound />
  const project = find(allProjects, item.project)
  const cert = find(allCertificates, item.certificate)

  return (
    <article className="wrap detail">
      <title>{`${item.title} – ${profile.name}`}</title>
      <div className="title">
        <p><Link to="/competitions">Competitions</Link> /</p>
        <h1>{item.title}</h1>
        <p className="meta"><Result>{item.result}</Result><Sample item={item} /></p>
      </div>

      <div className="box main">
        <div className="cover"><Cover item={item} eager /></div>
        <div className="readme">
          <p className="lead">{item.summary}</p>
          <h2>Challenge</h2><p>{item.challenge}</p>
          <h2>What I did</h2><ul>{item.work.map((w) => <li key={w}>{w}</li>)}</ul>
          <h2>What I learned</h2><p>{item.learned}</p>
          {item.gallery?.length > 0 && (
            <><h2>Competition photos</h2><div className="gallery">{item.gallery.map((g) => <img key={g.src} src={g.src} alt={g.alt} loading="lazy" />)}</div></>
          )}
        </div>
      </div>

      <aside>
        <section>
          <h2>About</h2>
          <dl>
            <div><dt>Organizer</dt><dd>{item.organizer}</dd></div>
            <div><dt>Level</dt><dd>{item.level}</dd></div>
            <div><dt>Date</dt><dd>{formatDate(item.date)}</dd></div>
          </dl>
          <ul className="tags">{item.tags.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
        </section>
        <section>
          <h2>Team</h2>
          <dl>{item.team.map((m, i) => <div key={i}><dt>{m.name}</dt><dd>{m.role}</dd></div>)}</dl>
        </section>
        {cert && (
          <section>
            <h2>Certificate</h2>
            <Link className="cert" to={cert.to} aria-label={`View certificate: ${cert.title}`}><Certificate cert={cert} /></Link>
          </section>
        )}
        {(project || item.links?.length > 0) && (
          <section>
            <h2>Submitted work</h2>
            <ul className="links">
              {project && <li><Link to={project.to}>{project.title}</Link></li>}
              {item.links?.map((l) => <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer">{l.label}</a></li>)}
            </ul>
          </section>
        )}
      </aside>
    </article>
  )
}
