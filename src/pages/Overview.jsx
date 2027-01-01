import { Link } from 'react-router'
import { profile } from '../data/profile.js'
import { allCompetitions, allProjects, find, formatDate } from '../data/index.js'
import Activity from '../components/Activity.jsx'
import Cover from '../components/Cover.jsx'
import Icon from '../components/Icon.jsx'
import Wireframe from '../components/Wireframe.jsx'
import { Result, Sample } from '../components/Tags.jsx'

const pinned = profile.pinned.map((s) => find([...allCompetitions, ...allProjects], s)).filter(Boolean)

export default function Overview() {
  return (
    <>
      <title>{`${profile.name} – ${profile.role}`}</title>
      <section className="box readme hello">
        <div>
        <h1>Hi, I'm {profile.name}</h1>
        {profile.about.map((t) => <p key={t}>{t}</p>)}
        </div>
        <Wireframe />
      </section>

      <section>
        <h2>Pinned</h2>
        <ul className="pins">
          {pinned.map((p) => (
            <li key={p.slug} className="box">
              <div className="thumb"><Cover item={p} eager /></div>
              <div className="body">
                <h3><Icon name={p.kind} /><Link className="cover-link" to={p.to}>{p.title}</Link></h3>
                <p>{p.summary}</p>
                <p className="meta">
                  {p.result && <Result>{p.result}</Result>}
                  <Sample item={p} />
                  <span>{p.category ?? p.level}</span>
                  <span>{formatDate(p.date)}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Activity />
    </>
  )
}
