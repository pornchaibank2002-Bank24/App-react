import { useState, type FormEvent } from 'react'
import SectionIntro from '../components/SectionIntro'
import { Input } from '../components/ui/input'
import { readAccount, saveAccount } from '../lib/account'

// หน้าเข้าสู่ระบบ เปิดเมื่อ url เป็น "/login"
// ปุ่ม Log in มุมขวาบนชี้มาที่นี่
// App.tsx เลือกเรนเดอร์ไฟล์นี้เมื่อ route.name เป็น 'login'
//
// กดส่งแล้วไม่ได้คุยกับเซิร์ฟเวอร์ ลำดับใน onSubmit คือ
// 1. กันไม่ให้เบราว์เซอร์โหลดหน้าเอง เพราะเรายังต้องตรวจค่าก่อน
// 2. อีเมลต้องมี @ และรหัสผ่านอย่างน้อย 4 ตัว ไม่งั้นโชว์ข้อความแล้วอยู่หน้านี้
// 3. ถ้าอีเมลตรงกับที่สมัครไว้ ใช้ชื่อตอนสมัคร
//    ถ้าไม่เคยสมัคร ใช้ข้อความหน้า @ เป็นชื่อ เพื่อให้กด Log in ได้อย่างเดียวก็เข้าได้
// 4. จำชื่อกับอีเมล แล้วเปิดหน้าแรกทั้งหน้า
//    เหตุผลที่ใช้ location.assign ไม่ใช่แค่เปลี่ยน state:
//    เมนูอยู่คนละหน้า โหลดใหม่แล้ว useEffect ของเมนูจะอ่านชื่อที่เพิ่งจำ
function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = email.trim()
    if (!trimmed.includes('@') || password.trim().length < 4) {
      setError('กรอกอีเมลให้มี @ และรหัสผ่านอย่างน้อย 4 ตัว')
      return
    }
    const existing = readAccount()
    const name = existing && existing.email === trimmed ? existing.name : trimmed.split('@')[0] || trimmed
    saveAccount({ name, email: trimmed })
    window.location.assign('/')
  }

  return (
    <section className="mx-auto max-w-md px-4 py-12 sm:px-8 sm:py-16">
      <SectionIntro
        eyebrow="ACCOUNT"
        title="เข้าสู่ระบบ"
        description="กรอกอีเมลกับรหัสผ่าน แล้วกลับไปหน้าแรกในชื่อของคุณ"
      />
      <form className="mt-8 grid gap-4" onSubmit={onSubmit}>
        <label className="grid gap-2 text-sm text-copy">
          อีเมล
          <Input
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            placeholder="you@email.com"
            onChange={(event) => setEmail(event.target.value)}
            className="h-11 rounded-full bg-white px-4"
          />
        </label>
        <label className="grid gap-2 text-sm text-copy">
          รหัสผ่าน
          <Input
            type="password"
            name="password"
            autoComplete="current-password"
            value={password}
            placeholder="อย่างน้อย 4 ตัว"
            onChange={(event) => setPassword(event.target.value)}
            className="h-11 rounded-full bg-white px-4"
          />
        </label>
        {error ? <p className="text-sm text-copy">{error}</p> : null}
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-stone px-6 text-sm text-white transition-colors hover:bg-ink"
        >
          เข้าสู่ระบบ
        </button>
      </form>
      <p className="mt-6 text-sm text-ash">
        ยังไม่มีบัญชี?{' '}
        <a href="/register" className="text-stone underline underline-offset-2">
          สมัครสมาชิก
        </a>
      </p>
    </section>
  )
}

export default LoginPage
