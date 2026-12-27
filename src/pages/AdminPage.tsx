import { useEffect, useState } from 'react'
import RequireAuth from '../components/RequireAuth'
import UserAvatar from '../components/UserAvatar'
import { readUsers, type StoredUser } from '../lib/account'

// หน้าแอดมินแบบเรียบง่าย
// โชว์รายชื่อสมาชิกจำลองในเครื่อง และมีทางกลับหน้าเว็บ
// ยังไม่ทำระบบสิทธิ์จริง ตามขอบเขตของงานนี้
function AdminPanel() {
  const [users, setUsers] = useState<StoredUser[]>([])

  useEffect(() => {
    setUsers(readUsers())
  }, [])

  return (
    <section className="bg-paper px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs tracking-[0.16em] text-mist">ADMIN</p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-ink">Admin panel</h1>
            <p className="mt-2 text-sm leading-6 text-ash">รายชื่อสมาชิกจำลองในเครื่องนี้ ยังไม่ต่อฐานข้อมูลจริง</p>
          </div>
          <a
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-line-strong bg-white px-5 text-sm text-stone hover:bg-sand"
          >
            กลับหน้าเว็บ
          </a>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl bg-sand">
          <ul className="divide-y divide-line">
            {users.map((user) => (
              <li key={user.email} className="flex items-center gap-3 px-4 py-4 sm:px-6">
                <UserAvatar src={user.avatar} name={user.name} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{user.name}</p>
                  <p className="truncate text-xs text-ash">
                    @{user.username} · {user.email}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    user.role === 'admin' ? 'bg-stone text-white' : 'bg-white text-stone'
                  }`}
                >
                  {user.role === 'admin' ? 'Admin' : 'Member'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function AdminPage() {
  return (
    <RequireAuth next="/admin" adminOnly>
      {() => <AdminPanel />}
    </RequireAuth>
  )
}

export default AdminPage
