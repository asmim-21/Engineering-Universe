import { universes } from '../data/content.js'
import { navigate } from '../router.js'
import Icon from './Icon.jsx'

// Shown for any hash route that doesn't resolve: an unknown path, topic, or
// popup. The markup and classes mirror public 404.html (served by GitHub Pages
// for unknown URL paths), so both "not found" pages look the same.
export default function NotFound({ universe, topic }) {
  const back = topic
    ? { label: `Back to ${topic.title}`, to: `/topic/${topic.id}` }
    : { label: `Back to the ${universe.short} map`, to: `/${universe.id}` }

  return (
    <div className="page-wrap">
      <section className="nf" aria-labelledby="nf-title">
        <div className="nf-kicker">Error 404 · Off the map</div>
        <div className="nf-code" aria-hidden="true">
          4<span className="nf-planet">0</span>4
        </div>
        <h1 id="nf-title">This page drifted out of the universe</h1>
        <p className="nf-blurb">
          {topic
            ? `That concept isn't part of ${topic.title}. The link may be old or mistyped.`
            : 'The link may be old or mistyped, or the page may have moved.'}
        </p>

        <button className="btn btn-kit nf-back" onClick={() => navigate(back.to)}>
          <Icon name="map" /> {back.label}
        </button>

        <div className="nf-jump">
          <div className="nf-jump-label">Or jump into a universe</div>
          <div className="nf-jump-list">
            {universes.map((u) => (
              <button key={u.id} className="nf-jump-item" onClick={() => navigate(`/${u.id}`)}>
                <span className="nf-jump-name">{u.name}</span>
                <span className="nf-jump-tag">{u.tagline}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
