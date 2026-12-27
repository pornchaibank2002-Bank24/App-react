import { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import RequireAuth from '../components/RequireAuth'
import { markNoticeRead, notices, readReadNoticeIds } from '../lib/notifications'

function AdminNotifications() {
  const [readIds, setReadIds] = useState<string[]>([])

  useEffect(() => {
    setReadIds(readReadNoticeIds())
  }, [])

  return (
    <AdminLayout current="notifications">
      <div className="rounded-3xl bg-sand px-5 py-8 sm:px-8">
        <p className="text-xs tracking-[0.16em] text-mist">ADMIN</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-ink">Notification</h1>
        <ul className="mt-8 divide-y divide-line overflow-hidden rounded-3xl bg-white">
          {notices.map((notice) => {
            const unread = !readIds.includes(notice.id)
            return (
              <li key={notice.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-ink">{notice.title}</p>
                  <p className="mt-1 text-sm leading-6 text-ash">{notice.detail}</p>
                  <p className="mt-1 text-xs text-mist">{notice.time}</p>
                  {unread ? <p className="mt-1 text-xs text-sage">ยังไม่อ่าน</p> : null}
                </div>
                <a
                  href={notice.href}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-stone px-5 text-sm text-white hover:bg-ink"
                  onClick={() => setReadIds(markNoticeRead(notice.id))}
                >
                  View
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </AdminLayout>
  )
}

function AdminNotificationsPage() {
  return (
    <RequireAuth next="/admin/notifications" adminOnly>
      {() => <AdminNotifications />}
    </RequireAuth>
  )
}

export default AdminNotificationsPage
