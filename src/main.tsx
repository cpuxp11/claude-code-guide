import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// GitHub Pages SPA redirect: convert ?/ query back to path
;(function () {
  const { search } = window.location
  if (search.startsWith('?/')) {
    const decoded = search
      .slice(2)
      .split('&')
      .map((s) => s.replace(/~and~/g, '&'))
      .join('?')
    window.history.replaceState(null, '', '/claude-code-guide/' + decoded + window.location.hash)
  }
})()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
