import { useEffect, useState } from 'react'
import { Bell } from 'lucide-react'
import {
  markAllNoticesRead,
  markNoticeRead,
  notices,
  readReadNoticeIds,
  unreadNoticeCount,
} from '../lib/notifications'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'

// กระดิ่งแจ้งเตือนบน Navbar
// กดแล้วเห็นรายการตัวอย่าง กดรายการแล้วไปบทความที่เกี่ยวข้อง
function NotificationMenu() {
  const [readIds, setReadIds] = useState<string[]>([])

  useEffect(() => {
    setReadIds(readReadNoticeIds())
  }, [])

  const unread = unreadNoticeCount(readIds)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={unread > 0 ? `การแจ้งเตือน ${unread} รายการที่ยังไม่อ่าน` : 'การแจ้งเตือน'}
        className="relative inline-flex size-11 items-center justify-center rounded-full text-stone transition-colors hover:bg-sand"
      >
        <Bell aria-hidden="true" className="size-5" />
        {unread > 0 ? (
          <span className="absolute top-2 right-2 inline-flex min-w-4 items-center justify-center rounded-full bg-moss px-1 text-[10px] leading-4 text-white">
            {unread}
          </span>
        ) : null}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={12} className="w-80 rounded-3xl bg-white p-3">
        <div className="flex items-center justify-between gap-3 px-2 py-1">
          <p className="text-sm font-medium text-ink">Notification</p>
          {unread > 0 ? (
            <DropdownMenuItem
              className="rounded-full px-2 py-1 text-xs text-sage data-highlighted:bg-sand"
              onClick={() => setReadIds(markAllNoticesRead())}
            >
              อ่านทั้งหมด
            </DropdownMenuItem>
          ) : null}
        </div>
        <div className="mt-1 grid gap-1">
          {notices.map((notice) => {
            const unreadItem = !readIds.includes(notice.id)
            return (
              <DropdownMenuLinkItem
                key={notice.id}
                href={notice.href}
                className={`items-start rounded-2xl px-3 py-3 ${unreadItem ? 'bg-sand' : ''}`}
                onClick={() => setReadIds(markNoticeRead(notice.id))}
              >
                <span className="grid gap-1">
                  <span className="text-sm text-ink">{notice.title}</span>
                  <span className="text-xs leading-5 text-ash">{notice.detail}</span>
                  <span className="text-[11px] text-mist">{notice.time}</span>
                </span>
              </DropdownMenuLinkItem>
            )
          })}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default NotificationMenu
