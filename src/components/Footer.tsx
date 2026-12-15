import { Github, Globe, Linkedin } from 'lucide-react'
import { filmYears } from '../data/years'

// ลิงก์ติดต่อท้ายทุกหน้า เปิดแท็บใหม่เพื่อไม่ให้คนดูหลุดจากรายการหนัง
// วิธีเปลี่ยนปลายทาง: แก้ href ในรายการนี้ ไอคอนต้องเป็นคอมโพเนนต์จาก lucide-react
const contacts = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com', icon: Github },
  { label: 'Website', href: 'https://lucide.dev', icon: Globe },
]

function Footer() {
  // ปีแรกกับปีสุดท้ายในข้อมูล เพิ่มปีใน filmYears แล้วช่วงปีตรงนี้เปลี่ยนตาม
  const firstYear = filmYears[0]
  const lastYear = filmYears[filmYears.length - 1]

  return (
    // mt-auto ดันท้ายหน้าไปชิดล่าง เมื่อเนื้อหาสั้นกว่าจอ
    <footer className="mt-auto border-t border-line bg-paper px-4 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm text-ash">
            หนังน่าดู · {firstYear}–{lastYear}
          </p>
          <div className="flex items-center gap-2">
            {/* วนรายการ contacts เป็นปุ่มกลมหนึ่งปุ่มต่อหนึ่งลิงก์ */}
            {contacts.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="inline-flex size-8 items-center justify-center rounded-full bg-stone text-white transition-colors hover:bg-ink"
              >
                {/* ไอคอนเป็นรูปอย่างเดียว ชื่อลิงก์อยู่ที่ aria-label ของปุ่ม */}
                <Icon size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        {/* ทางกลับหน้าแรก จากทุกหน้าที่ใช้ Footer */}
        <a href="/" className="text-sm text-stone underline underline-offset-2">
          หน้าแรก
        </a>
      </div>
    </footer>
  )
}

export default Footer
