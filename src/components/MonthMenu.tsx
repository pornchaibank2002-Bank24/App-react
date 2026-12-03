import { useEffect, useRef, useState } from 'react'
import { moviesInMonth } from '../data/movies'
import { monthPath, months } from '../data/months'

function MonthMenu({ activeMonth }: { activeMonth?: number }) {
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
        className="rounded-full bg-[#292722] px-5 py-1.5 text-xs font-medium tracking-wide text-white"
      >
        Month
      </button>

      {open ? (
        <div className="absolute left-0 top-[calc(100%+0.6rem)] z-30 w-[19rem] rounded-2xl border border-[#e8e6e2] bg-white p-3 shadow-lg">
          <p className="px-1 pb-2 text-[11px] tracking-wide text-[#8a847c]">เลือกเดือนในปี 2026</p>
          <div className="grid grid-cols-3 gap-2">
            {months.map((month) => {
              const active = activeMonth === month.id
              const count = moviesInMonth(month.id).length
              return (
                <a
                  key={month.id}
                  href={monthPath(month.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-xl px-2 py-2 text-center text-xs ${
                    active ? 'bg-[#292722] text-white' : 'bg-[#f7f5f2] text-[#292722]'
                  }`}
                >
                  <span className="block font-medium">{month.short}</span>
                  <span className={`block text-[10px] ${active ? 'text-white/70' : 'text-[#8a847c]'}`}>
                    {count} เรื่อง
                  </span>
                </a>
              )
            })}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default MonthMenu
