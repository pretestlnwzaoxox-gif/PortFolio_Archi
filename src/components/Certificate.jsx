import { formatDate } from '../data/index.js'

const isPdf = (file) => /\.pdf$/i.test(file)

// Used in the list (thumbnail) and in the viewer (full)
export default function Certificate({ cert, full = false }) {
  if (cert.file && isPdf(cert.file) && full) return <iframe className="pdf" src={cert.file} title={cert.title} />
  if (cert.file && !isPdf(cert.file)) return <img src={cert.file} alt={`Certificate: ${cert.title}`} loading="lazy" />
  return (
    <div className={`paper ${full ? 'full' : ''}`}>
      <span>{cert.file ? 'PDF file' : 'Certificate file not added yet'}</span>
      <strong>{cert.title}</strong>
      <span>{cert.issuer}</span>
      <span>{formatDate(cert.date)}</span>
    </div>
  )
}
