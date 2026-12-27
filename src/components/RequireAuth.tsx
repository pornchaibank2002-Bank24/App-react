import { useEffect, useState, type ReactNode } from 'react'
import { loginPath, readAccount, type Account } from '../lib/account'

// กันหน้าสมาชิกเมื่อยังไม่เข้าสู่ระบบ
// เซิร์ฟเวอร์ไม่มี localStorage จึงวาดข้อความรอไว้ก่อน
// พอเบราว์เซอร์อ่านบัญชีแล้ว ถ้ายังไม่เข้า จะพาไป /login พร้อม next กลับมาหน้าเดิม
function RequireAuth({
  next,
  adminOnly = false,
  children,
}: {
  next: string
  adminOnly?: boolean
  children: (account: Account) => ReactNode
}) {
  const [account, setAccount] = useState<Account | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const current = readAccount()
    if (!current) {
      window.location.replace(loginPath(next))
      return
    }
    if (adminOnly && current.role !== 'admin') {
      window.location.replace('/')
      return
    }
    setAccount(current)
    setReady(true)
  }, [adminOnly, next])

  if (!ready || !account) {
    return (
      <section className="bg-paper px-4 py-16 text-center">
        <p className="text-sm text-ash">กำลังตรวจสอบการเข้าสู่ระบบ...</p>
      </section>
    )
  }

  return children(account)
}

export default RequireAuth
