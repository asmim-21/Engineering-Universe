import { useEffect, useState } from 'react'
import { DEFAULT_UNIVERSE } from './data/content.js'

// Hash routing keeps the build a single static file set — no server rewrites
// needed, so it can be served from any static host.
//
// Routes:
//   #/                          homepage (default universe)
//   #/<universeId>              homepage for a universe (e.g. #/computer)
//   #/<universeId>/toolkit      that universe's toolkit, open over its home
//   #/topic/<topicId>           topic canvas (universe inferred from the topic)
//   #/topic/<topicId>/<popupId> topic canvas with a popup open
//   #/topic/<topicId>/toolkit   topic canvas with its universe's toolkit open
//   #/toolkit                   default universe's toolkit (back-compat)
//
// Anything else parses to view 'notFound'. App also treats a well-formed route
// whose topic or popup doesn't exist as not found.

const UNIVERSE_IDS = ['software', 'computer', 'programming']

export function parseHash(hash) {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)

  const notFound = { view: 'notFound', universe: null, topicId: null, popupId: null, toolkit: false }

  if (parts.length === 0) {
    return { view: 'home', universe: DEFAULT_UNIVERSE, topicId: null, popupId: null, toolkit: false }
  }
  if (parts[0] === 'topic' && parts[1] && parts.length <= 3) {
    const toolkit = parts[2] === 'toolkit'
    return { view: 'topic', universe: null, topicId: parts[1], popupId: toolkit ? null : parts[2] || null, toolkit }
  }
  if (parts[0] === 'toolkit' && parts.length === 1) {
    return { view: 'home', universe: DEFAULT_UNIVERSE, topicId: null, popupId: null, toolkit: true }
  }
  if (UNIVERSE_IDS.includes(parts[0]) && (parts.length === 1 || (parts.length === 2 && parts[1] === 'toolkit'))) {
    return {
      view: 'home',
      universe: parts[0],
      topicId: null,
      popupId: null,
      toolkit: parts[1] === 'toolkit'
    }
  }
  return notFound
}

export function useRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash))

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

export function navigate(path) {
  window.location.hash = path
}
