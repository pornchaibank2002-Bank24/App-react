import { useState, type FormEvent } from 'react'
import SectionIntro from '../components/SectionIntro'
import { Input } from '../components/ui/input'
import { saveAccount } from '../lib/account'

// หน้าสมัครสมาชิก เปิดเมื่อ url เป็น "/register"
// ปุ่ม Sign up มุมขวาบนชี้มาที่นี่
// App.tsx เลือกเรนเดอร์ไฟล์นี้เมื่อ route.name เป็น 'register'
//
// ต่างจากหน้าเข้าสู่ระบบตรงที่ต้องมีชื่อ และรหัสผ่านสองช่องต้องตรงกัน
// ผ่านแล้วจำชื่อกับอีเมลทันที ไม่ต้องไปกด Log in ซ้ำ
// รหัสผ่านไม่ถูกเก็บ เหตุผลอยู่ใน src/lib/account.ts
// เปิดหน้าแรกทั้งหน้าด้วยเหตุผลเดียวกับ LoginPage: ให้เมนูอ่านชื่อรอบใหม่
function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    if (!trimmedName) {
      setError('กรอกชื่อที่จะโชว์ในเมนู')
      return
    }
    if (!trimmedEmail.includes('@')) {
      setError('กรอกอีเมลให้มี @')
      return
    }
    if (password.trim().length < 4) {
      setError('รหัสผ่านต้องมีอย่างน้อย 4 ตัว')
      return
    }
    if (password !== confirm) {
      setError('รหัสผ่านทั้งสองช่องต้องตรงกัน')
      return
    }
    saveAccount({ name: trimmedName, email: trimmedEmail })
    window.location.assign('/')
  }

  return (
    <section className="mx-auto max-w-md px-4 py-12 sm:px-8 sm:py-16">
      <SectionIntro
        eyebrow="ACCOUNT"
        title="สมัครสมาชิก"
        description="ตั้งชื่อกับอีเมล แล้วกลับไปหน้าแรกในชื่อนั้น"
      />
      <form className="mt-8 grid gap-4" onSubmit={onSubmit}>
        <label className="grid gap-2 text-sm text-copy">
          ชื่อ
          <Input
            name="name"
            autoComplete="name"
            value={name}
            placeholder="ชื่อที่โชว์ในเมนู"
            onChange={(event) => setName(event.target.value)}
            className="h-11 rounded-full bg-white px-4"
          />
        </label>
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
            autoComplete="new-password"
            value={password}
            placeholder="อย่างน้อย 4 ตัว"
            onChange={(event) => setPassword(event.target.value)}
            className="h-11 rounded-full bg-white px-4"
          />
        </label>
        <label className="grid gap-2 text-sm text-copy">
          ยืนยันรหัสผ่าน
          <Input
            type="password"
            name="confirm"
            autoComplete="new-password"
            value={confirm}
            placeholder="พิมพ์รหัสผ่านอีกครั้ง"
            onChange={(event) => setConfirm(event.target.value)}
            className="h-11 rounded-full bg-white px-4"
          />
        </label>
        {error ? <p className="text-sm text-copy">{error}</p> : null}
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-stone px-6 text-sm text-white transition-colors hover:bg-ink"
        >
          สมัครสมาชิก
        </button>
      </form>
      <p className="mt-6 text-sm text-ash">
        มีบัญชีแล้ว?{' '}
        <a href="/login" className="text-stone underline underline-offset-2">
          เข้าสู่ระบบ
        </a>
      </p>
    </section>
  )
}

export default RegisterPage
