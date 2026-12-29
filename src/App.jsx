import { useEffect } from 'react'
import { topicById, allPopups, universeById, DEFAULT_UNIVERSE } from './data/content.js'
import { useRoute, navigate } from './router.js'
import TopBar from './components/TopBar.jsx'
import Home from './components/Home.jsx'
import TopicCanvas from './components/TopicCanvas.jsx'
import Popup from './components/Popup.jsx'
import Toolkit from './components/Toolkit.jsx'
import NotFound from './components/NotFound.jsx'

// Route ids come from the URL, so only match own keys: a plain lookup would let
// #/topic/constructor resolve to an inherited Object property and crash the page.
const lookup = (map, id) => (id && Object.hasOwn(map, id) ? map[id] : null)

export default function App() {
  const route = useRoute()
  const topic = lookup(topicById, route.topicId)
  // A popup only opens over the topic it belongs to, so a link like
  // #/topic/bash/<python-popup> can't show one topic's sheet over another's page.
  const found = lookup(allPopups, route.popupId)
  const popup = found && found.topicId === topic?.id ? found : null

  // Unknown hash, unknown topic, or a popup that doesn't exist in this topic.
  const notFound =
    route.view === 'notFound' || (route.view === 'topic' && !topic) || Boolean(route.popupId && !popup)

  // The active universe is the one the topic belongs to, or the one named in the
  // URL for the homepage/toolkit, falling back to the default.
  const activeUniverseId = topic ? topic.universe : route.universe || DEFAULT_UNIVERSE
  const universe = universeById[activeUniverseId] ?? universeById[DEFAULT_UNIVERSE]

  useEffect(() => {
    const page = notFound ? 'Page not found' : (popup?.title ?? topic?.title)
    document.title = page ? `${page} — Engineering Universe` : 'Engineering Universe'
  }, [notFound, topic, popup])

  const closeOverlay = () => navigate(topic ? `/topic/${topic.id}` : `/${activeUniverseId}`)

  return (
    <div className="app">
      <TopBar universe={universe} topic={notFound ? null : topic} />

      {notFound ? (
        <NotFound universe={universe} topic={topic} />
      ) : topic ? (
        <TopicCanvas topic={topic} />
      ) : (
        <Home universe={universe} />
      )}

      <footer className="site-footer">
        Built by <span className="site-footer-name">Asmi Mitra</span>
      </footer>

      {!notFound && popup && <Popup popup={popup} siblings={topic?.popups} onClose={closeOverlay} />}
      {!notFound && route.toolkit && <Toolkit universe={universe} onClose={closeOverlay} />}
    </div>
  )
}
