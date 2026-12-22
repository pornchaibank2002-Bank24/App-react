import { useEffect, useState, type FormEvent } from 'react'
import AuthField from '../components/AuthField'
import { toast } from '../components/ui/toast'
import { isValidEmail, loginUser } from '../lib/account'
import { safeReturnPath } from '../lib/engagement'

type FieldErrors = {
  email?: string
  password?: string
}

// หน้าเข้าสู่ระบบ เปิดเมื่อ url เป็น "/login"
// ปุ่ม Log in บนแถบเมนูชี้มาที่นี่
//
// ลำดับตามโจทย์ข้อ 4
// 1. กรอกอีเมลกับรหัสผ่าน
// 2. รูปแบบไม่ถูก โชว์ข้อความใต้ช่องนั้น
// 3. ไม่พบบัญชี หรือรหัสผ่านผิด โชว์ toast และข้อความในฟอร์ม
// 4. สำเร็จแล้วไปหน้าถัดไป ถ้ามาจากหน้าอ่านจะกลับไปบทความนั้น
function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [nextQuery, setNextQuery] = useState('')

  useEffect(() => {
    const next = new URLSearchParams(window.location.search).get('next')
    if (next) setNextQuery(`?next=${encodeURIComponent(next)}`)
  }, [])

  function clearError(field: keyof FieldErrors) {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
    setFormError('')
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: FieldErrors = {}
    const trimmedEmail = email.trim()

    if (!trimmedEmail) nextErrors.email = 'กรุณากรอกอีเมล'
    else if (!isValidEmail(trimmedEmail)) nextErrors.email = 'อีเมลไม่ถูกต้อง'
    if (!password) nextErrors.password = 'กรุณากรอกรหัสผ่าน'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setFormError('')
      return
    }

    const result = loginUser(trimmedEmail, password)
    if (!result.ok) {
      const message =
        result.reason === 'wrong-password'
          ? 'รหัสผ่านไม่ถูกต้อง'
          : 'ไม่พบบัญชีนี้ในระบบ'
      setErrors({
        email: result.reason === 'not-found' ? 'ไม่พบบัญชีนี้ในระบบ' : undefined,
        password: result.reason === 'wrong-password' ? 'รหัสผ่านไม่ถูกต้อง' : undefined,
      })
      setFormError(message)
      toast.add({
        type: 'error',
        title: 'เข้าสู่ระบบไม่สำเร็จ',
        description:
          result.reason === 'wrong-password'
            ? 'รหัสผ่านไม่ถูกต้อง หรืออีเมลนี้ยังไม่มีในระบบ'
            : 'ไม่พบบัญชีนี้ในระบบ กรุณาสมัครสมาชิกก่อน',
      })
      return
    }

    const next = safeReturnPath(new URLSearchParams(window.location.search).get('next'))
    window.location.assign(next)
  }

  return (
    <section className="bg-paper px-4 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-md rounded-3xl bg-sand px-6 py-10 sm:px-10">
        <p className="text-center text-xs tracking-[0.16em] text-mist">ACCOUNT</p>
        <h1 className="mt-2 text-center font-serif text-3xl font-semibold text-ink">Log in</h1>
        <p className="mt-3 text-center text-sm leading-6 text-ash">เข้าสู่ระบบด้วยอีเมลที่สมัครไว้ในเครื่องนี้</p>
        <form className="mt-8 grid gap-4" onSubmit={onSubmit} noValidate>
          <AuthField
            id="login-email"
            label="Email"
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            placeholder="Email"
            error={errors.email}
            onChange={(event) => {
              setEmail(event.target.value)
              clearError('email')
            }}
          />
          <AuthField
            id="login-password"
            label="Password"
            type="password"
            name="password"
            autoComplete="current-password"
            value={password}
            placeholder="Password"
            error={errors.password}
            onChange={(event) => {
              setPassword(event.target.value)
              clearError('password')
            }}
          />
          {formError ? <p className="text-sm text-destructive">{formError}</p> : null}
          <button
            type="submit"
            className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-stone px-6 text-sm text-white transition-colors hover:bg-ink"
          >
            Log in
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-ash">
          Don&apos;t have any account?{' '}
          <a href={`/register${nextQuery}`} className="font-medium text-stone underline underline-offset-2">
            Sign up
          </a>
        </p>
        <p className="mt-4 text-center text-xs leading-5 text-mist">
          บัญชีตัวอย่าง: editor@filmhouse.local / cinema6
        </p>
      </div>
    </section>
  )
}

export default LoginPage
