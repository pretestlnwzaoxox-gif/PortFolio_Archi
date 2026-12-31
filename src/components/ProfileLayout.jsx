import { Outlet } from 'react-router'
import { profile } from '../data/profile.js'
import Scene from './Scene.jsx'

export default function ProfileLayout() {
  return (
    <div className="wrap profile">
      <aside>
        <div className="who">
          <div className="avatar">
            {profile.avatar ? <img src={profile.avatar} alt={profile.name} /> : <Scene name="courtyard" label="Drawing in place of a profile photo" />}
          </div>
          <div>
            <p className="name">{profile.name}</p>
            <p className="muted">{profile.role}</p>
          </div>
        </div>
        <p>{profile.intro}</p>
        <a className="button" href={`mailto:${profile.email}`}>Email me</a>
        <h2>Skills</h2>
        <ul className="tags">{profile.skills.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
        <h2>Links</h2>
        <ul className="links">
          {profile.links.map((l) => <li key={l.label}><a href={l.url} target="_blank" rel="noreferrer">{l.label}</a></li>)}
        </ul>
      </aside>
      <div><Outlet /></div>
    </div>
  )
}
