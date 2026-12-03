import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { matchRoute, pageTitle } from './lib/route'

export function render(url: string) {
  const route = matchRoute(url)
  const title = pageTitle(route)
  const html = renderToString(
    <StrictMode>
      <App url={url} />
    </StrictMode>,
  )
  return {
    html,
    head: `<title>${title}</title><meta name="description" content="แนะนำหนังต่างประเทศปี 2026 แยกตามเดือนที่เข้าฉายและรอบเทศกาล" />`,
  }
}
