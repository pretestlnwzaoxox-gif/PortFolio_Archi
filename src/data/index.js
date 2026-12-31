import { projects } from './projects.js'
import { competitions } from './competitions.js'
import { certificates } from './certificates.js'

const newest = (a, b) => b.date.localeCompare(a.date)
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const monthNames = months
export const formatDate = (d) => `${months[Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)}`

export const allProjects = projects.map((p) => ({ ...p, kind: 'project', to: `/projects/${p.slug}` })).sort(newest)
export const allCompetitions = competitions.map((c) => ({ ...c, kind: 'competition', to: `/competitions/${c.slug}` })).sort(newest)
export const allCertificates = certificates.map((c) => ({ ...c, kind: 'certificate', to: `/certificates?view=${c.slug}` })).sort(newest)

export const activity = [...allProjects, ...allCompetitions, ...allCertificates].sort(newest)
export const find = (list, slug) => list.find((x) => x.slug === slug)
