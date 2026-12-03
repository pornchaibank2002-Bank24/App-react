export type Route =
  | { name: 'home' }
  | { name: 'month'; month: number }
  | { name: 'year'; year: number }
  | { name: 'not-found' }

export function normalizePath(url: string) {
  const raw = url.split('?')[0]?.split('#')[0] ?? ''
  const withSlash = raw.startsWith('/') ? raw : `/${raw}`
  if (withSlash.length > 1 && withSlash.endsWith('/')) {
    return withSlash.slice(0, -1)
  }
  return withSlash === '' ? '/' : withSlash
}

export function matchRoute(url: string): Route {
  const path = normalizePath(url)
  if (path === '/') return { name: 'home' }

  const monthMatch = path.match(/^\/2026\/(0[1-9]|1[0-2])$/)
  if (monthMatch) {
    return { name: 'month', month: Number(monthMatch[1]) }
  }

  const yearMatch = path.match(/^\/year\/(201[6-9]|202[0-6])$/)
  if (yearMatch) {
    return { name: 'year', year: Number(yearMatch[1]) }
  }

  return { name: 'not-found' }
}

export function pageTitle(route: Route) {
  if (route.name === 'home') return '10 อันดับหนังที่คนดูมากที่สุดปี 2026'
  if (route.name === 'year') return `${route.year} · หนังน่าดู`
  if (route.name === 'month') {
    const names = [
      '',
      'มกราคม',
      'กุมภาพันธ์',
      'มีนาคม',
      'เมษายน',
      'พฤษภาคม',
      'มิถุนายน',
      'กรกฎาคม',
      'สิงหาคม',
      'กันยายน',
      'ตุลาคม',
      'พฤศจิกายน',
      'ธันวาคม',
    ]
    return `${names[route.month]} 2026 · หนังต่างประเทศปีนี้`
  }
  return 'ไม่พบหน้า · หนังต่างประเทศปี 2026'
}
