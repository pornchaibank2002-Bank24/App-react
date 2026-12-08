import { Github, Globe, Linkedin } from 'lucide-react'

const contacts = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com', icon: Github },
  { label: 'Website', href: 'https://lucide.dev', icon: Globe },
]

function Footer() {
  return (
    <footer className="mt-auto border-t border-[#eceae6] bg-[#f6f5f3] px-4 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm text-[#6f6a64]">หนังน่าดู · 2016–2026</p>
          <div className="flex items-center gap-2">
            {contacts.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="inline-flex size-8 items-center justify-center rounded-full bg-[#3c3a37] text-white"
              >
                <Icon size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <a href="/" className="text-sm text-[#292722] underline underline-offset-2">
          หน้าแรก
        </a>
      </div>
    </footer>
  )
}

export default Footer
