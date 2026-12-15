import { useState } from 'react'
import { monthPath, months } from '../data/months'
import { useDismissible } from '../lib/useDismissible'

// ปุ่ม Month บนแถบเมนู กดแล้วเปิดตาราง 12 เดือน
// activeMonth มาจาก NavBar เพื่อระบายสีเดือนของหน้าที่เปิดอยู่
function MonthMenu({ activeMonth }: { activeMonth?: number }) {
  // open จำว่าตารางเดือนเปิดหรือปิด กดปุ่มแล้วสลับค่า
  const [open, setOpen] = useState(false)
  // คลิกนอกกรอบหรือกด Escape แล้วปิดตาราง
  const rootRef = useDismissible<HTMLDivElement>(open, () => setOpen(false))

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 items-center rounded-full bg-stone px-3.5 text-xs font-medium tracking-wide text-white transition-colors hover:bg-ink sm:px-5"
      >
        Month
      </button>

      {/* เปิดอยู่ค่อยสร้างตาราง ปิดแล้วเอาออกจากหน้า */}
      {open ? (
        <div className="fixed inset-x-3 top-[calc(4rem+env(safe-area-inset-top,0px))] z-30 max-h-[min(28rem,calc(100dvh-6rem))] overflow-y-auto rounded-2xl border border-line bg-white p-3 shadow-lg sm:absolute sm:inset-x-auto sm:top-[calc(100%+0.6rem)] sm:left-0 sm:max-h-none sm:w-[19rem]">
          <p className="px-1 pb-2 text-[11px] tracking-wide text-mist">เลือกเดือนในปี 2026</p>
          <div className="grid grid-cols-3 gap-2">
            {months.map((month) => {
              // เดือนที่ตรงกับหน้าปัจจุบันได้สีเข้ม
              const active = activeMonth === month.id
              return (
                <a
                  key={month.id}
                  href={monthPath(month.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-11 items-center justify-center rounded-xl px-2 py-2 text-center text-xs font-medium transition-colors ${
                    active ? 'bg-stone text-white' : 'bg-paper text-stone hover:bg-sand'
                  }`}
                >
                  {month.short}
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
