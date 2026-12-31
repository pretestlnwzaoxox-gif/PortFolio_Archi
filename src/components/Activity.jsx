import { useState } from 'react'
import { Link } from 'react-router'
import { activity, formatDate, monthNames } from '../data/index.js'
import Icon from './Icon.jsx'
import { Sample } from './Tags.jsx'

const verbs = { project: 'Completed project', competition: 'Entered', certificate: 'Earned certificate' }
const years = [...new Set(activity.map((a) => a.date.slice(0, 4)))]

export default function Activity() {
  const [year, setYear] = useState(null)
  const shown = year ? activity.filter((a) => a.date.startsWith(year)) : activity

  return (
    <section>
      <h2>{activity.length} activities since {years.at(-1)}</h2>
      <div className="box calendar">
        <div className="scroll">
          <table>
            <thead>
              <tr><th><span className="sr">Year</span></th>{monthNames.map((m) => <th key={m} scope="col">{m}</th>)}</tr>
            </thead>
            <tbody>
              {years.map((y) => (
                <tr key={y}>
                  <th scope="row">{y}</th>
                  {monthNames.map((m, i) => {
                    const items = activity.filter((a) => a.date === `${y}-${String(i + 1).padStart(2, '0')}`)
                    return (
                      <td key={m}>
                        <span className={`cell l${Math.min(items.length, 3)}`} title={items.map((a) => a.title).join('\n') || undefined}>
                          <span className="sr">{items.length} {items.length === 1 ? 'activity' : 'activities'}</span>
                        </span>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="filters" role="group" aria-label="Choose a year">
        {[null, ...years].map((y) => (
          <button key={y ?? 'all'} type="button" aria-pressed={year === y} onClick={() => setYear(y)}>{y ?? 'All years'}</button>
        ))}
      </div>
      <ol className="timeline">
        {shown.map((a) => (
          <li key={a.kind + a.slug}>
            <span className={`dot ${a.kind}`}><Icon name={a.kind} /></span>
            <p>{verbs[a.kind]} <Link to={a.to}>{a.title}</Link> <Sample item={a} /></p>
            <time dateTime={a.date}>{formatDate(a.date)}</time>
          </li>
        ))}
      </ol>
    </section>
  )
}
