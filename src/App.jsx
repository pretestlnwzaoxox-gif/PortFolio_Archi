import { useEffect } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router'
import { profile } from './data/profile.js'
import { allCertificates, allCompetitions, allProjects } from './data/index.js'
import Icon from './components/Icon.jsx'
import ProfileLayout from './components/ProfileLayout.jsx'
import Overview from './pages/Overview.jsx'
import Projects from './pages/Projects.jsx'
import Project from './pages/Project.jsx'
import Competitions from './pages/Competitions.jsx'
import Competition from './pages/Competition.jsx'
import Certificates from './pages/Certificates.jsx'
import NotFound from './pages/NotFound.jsx'

const tabs = [
  { to: '/', label: 'Overview', icon: 'overview' },
  { to: '/projects', label: 'Projects', icon: 'project', count: allProjects.length },
  { to: '/competitions', label: 'Competitions', icon: 'competition', count: allCompetitions.length },
  { to: '/certificates', label: 'Certificates', icon: 'certificate', count: allCertificates.length },
]

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <div className="wrap"><Link to="/" className="brand">{profile.name}</Link></div>
        <nav className="wrap scroll" aria-label="Main menu">
          {tabs.map((t) => (
            <NavLink key={t.to} to={t.to} end={t.to === '/'}>
              <Icon name={t.icon} />{t.label}{t.count > 0 && <span className="count">{t.count}</span>}
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route element={<ProfileLayout />}>
            <Route index element={<Overview />} />
            <Route path="projects" element={<Projects />} />
            <Route path="competitions" element={<Competitions />} />
            <Route path="certificates" element={<Certificates />} />
          </Route>
          <Route path="projects/:slug" element={<Project />} />
          <Route path="competitions/:slug" element={<Competition />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>
        <div className="wrap">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          {profile.sampleNote && <p>{profile.sampleNote}</p>}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </footer>
    </>
  )
}
