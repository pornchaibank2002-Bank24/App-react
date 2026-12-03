import Footer from './components/Footer'
import NavBar from './components/NavBar'
import HomePage from './pages/HomePage'
import MonthPage from './pages/MonthPage'
import NotFoundPage from './pages/NotFoundPage'
import YearPage from './pages/YearPage'
import { matchRoute } from './lib/route'

function App({ url = '/' }: { url?: string }) {
  const route = matchRoute(url)

  return (
    <div className="flex min-h-svh flex-col bg-[#faf9f7] text-[#292722]">
      <NavBar
        current={route.name === 'not-found' ? 'not-found' : route.name}
        activeMonth={route.name === 'month' ? route.month : undefined}
        activeYear={route.name === 'year' ? route.year : undefined}
      />
      <main className="flex-1 pt-[calc(4rem+env(safe-area-inset-top,0px))]">
        {route.name === 'home' ? <HomePage /> : null}
        {route.name === 'month' ? <MonthPage month={route.month} /> : null}
        {route.name === 'year' ? <YearPage year={route.year} /> : null}
        {route.name === 'not-found' ? <NotFoundPage /> : null}
      </main>
      <Footer />
    </div>
  )
}

export default App
