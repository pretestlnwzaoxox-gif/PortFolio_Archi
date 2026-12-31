import { Link } from 'react-router'
import { profile } from '../data/profile.js'
import { allCompetitions, formatDate } from '../data/index.js'
import Cover from '../components/Cover.jsx'
import ListPage from '../components/ListPage.jsx'
import { Result, Sample } from '../components/Tags.jsx'

const levels = [...new Set(allCompetitions.map((c) => c.level))]

export default function Competitions() {
  return (
    <>
      <title>{`Competitions – ${profile.name}`}</title>
      <ListPage title="Competitions" items={allCompetitions} options={levels} field="level" text={(c) => [c.title, c.organizer, c.result, c.summary, ...c.tags].join(' ')}>
        {(shown) => (
          <ul className="rows">
            {shown.map((c) => (
              <li key={c.slug}>
                <div>
                  <h2><Link className="cover-link" to={c.to}>{c.title}</Link></h2>
                  <p className="meta"><Result>{c.result}</Result><Sample item={c} /></p>
                  <p>{c.summary}</p>
                  <p className="meta"><span>{c.organizer}</span><span>{c.level}</span><span>{formatDate(c.date)}</span></p>
                </div>
                <div className="thumb"><Cover item={c} /></div>
              </li>
            ))}
          </ul>
        )}
      </ListPage>
    </>
  )
}
