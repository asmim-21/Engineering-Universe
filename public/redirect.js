// Loaded by 404.html only. GitHub Pages serves that page for any URL path it has
// no file for. The app routes with the hash (#/topic/bash), so a path-style link
// such as /topic/bash or /programming is forwarded to its hash route instead of
// dead-ending there. Anything unrecognised stays on the 404 page.
//
// This is a plain blocking script (not a module) so the redirect happens before
// the page paints, and an external file so the CSP needs no 'unsafe-inline'.
;(function () {
  // This file sits at the site root, so its own folder is the base path.
  var base = new URL('.', document.currentScript.src).pathname
  var path = window.location.pathname
  if (path.indexOf(base) !== 0) return
  var rest = path.slice(base.length).replace(/\/+$/, '')
  var first = rest.split('/')[0]
  if (['software', 'computer', 'programming', 'topic', 'toolkit'].indexOf(first) !== -1) {
    window.location.replace(base + '#/' + rest)
  }
})()
