import { Link } from 'react-router'
import { profile } from '../data/profile.js'
import { categories } from '../data/projects.js'
import { allCompetitions, allProjects, formatDate } from '../data/index.js'
import Cover from '../components/Cover.jsx'
import ListPage from '../components/ListPage.jsx'
import { Result, Sample } from '../components/Tags.jsx'

export default function Projects() {
  return (
    <>
      <title>{`Projects – ${profile.name}`}</title>
      <ListPage title="Projects" items={allProjects} options={categories} field="category" text={(p) => `${p.title} ${p.stack.join(' ')} ${p.summary}`}>
        {(shown) => (
          <ul className="rows">
            {shown.map((p) => {
              const contest = allCompetitions.find((c) => c.project === p.slug)
              return (
                <li key={p.slug}>
                  <div>
                    <h2><Link className="cover-link" to={p.to}>{p.title}</Link></h2>
                    <p>{p.summary}</p>
                    <ul className="tags">{p.stack.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
                    <p className="meta">
                      {contest && <><Result>{contest.result}</Result><Sample item={contest} /></>}
                      <span>{p.category}</span><span>{formatDate(p.date)}</span>
                    </p>
                  </div>
                  <div className="thumb"><Cover item={p} /></div>
                </li>
              )
            })}
          </ul>
        )}
      </ListPage>
    </>
  )
}
