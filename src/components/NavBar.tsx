import MonthMenu from './MonthMenu'
import YearMenu from './YearMenu'

function NavBar({
  current,
  activeMonth,
  activeYear,
}: {
  current: 'home' | 'month' | 'year' | 'not-found'
  activeMonth?: number
  activeYear?: number
}) {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex flex-wrap items-center justify-between gap-2 border-b border-[#e8e6e2] bg-[#faf9f7] px-5 py-3 sm:px-8">
      <div className="flex items-center gap-2">
        <MonthMenu activeMonth={activeMonth} />
        <YearMenu activeYear={activeYear} />
      </div>

      <div className="flex items-center gap-2">
        <a
          href="/"
          aria-current={current === 'home' ? 'page' : undefined}
          className={`rounded-full border px-4 py-1.5 text-xs ${
            current === 'home'
              ? 'border-[#292722] bg-[#292722] text-white'
              : 'border-[#bdb9b2] text-[#292722]'
          }`}
        >
          หน้าแรก
        </a>
        <a
          href="/2026/12"
          className="rounded-full bg-[#a6b89b] px-4 py-1.5 text-xs font-medium text-[#292722]"
        >
          เดือนนี้
        </a>
      </div>
    </nav>
  )
}

export default NavBar
