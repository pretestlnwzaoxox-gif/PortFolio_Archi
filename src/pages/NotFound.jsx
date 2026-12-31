import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="wrap missing">
      <title>Page not found</title>
      <h1>Page not found</h1>
      <p>The link may have changed. <Link to="/">Back to overview</Link></p>
    </section>
  )
}
