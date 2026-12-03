import { useEffect, useRef, useState } from 'react'
import { filmYears, yearPath } from '../data/years'

function YearMenu({ activeYear }: { activeYear?: number }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 items-center rounded-full border border-[#292722] bg-white px-3.5 text-xs font-medium tracking-wide text-[#292722] sm:px-5"
      >
        Year
      </button>

      {open ? (
        <div className="fixed inset-x-3 top-[calc(4rem+env(safe-area-inset-top,0px))] z-30 max-h-[min(28rem,calc(100dvh-6rem))] overflow-y-auto rounded-2xl border border-[#e8e6e2] bg-white p-3 shadow-lg sm:absolute sm:inset-x-auto sm:top-[calc(100%+0.6rem)] sm:left-0 sm:max-h-none sm:w-56">
          <p className="px-1 pb-2 text-[11px] tracking-wide text-[#8a847c]">หนังน่าดูรายปี</p>
          <div className="grid grid-cols-3 gap-2">
            {filmYears.map((year) => {
              const active = activeYear === year
              return (
                <a
                  key={year}
                  href={yearPath(year)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-11 items-center justify-center rounded-xl px-2 py-2 text-center text-xs font-medium ${
                    active ? 'bg-[#292722] text-white' : 'bg-[#f7f5f2] text-[#292722]'
                  }`}
                >
                  {year}
                </a>
              )
            })}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default YearMenu
