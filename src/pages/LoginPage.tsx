import { useEffect, useState, type FormEvent } from 'react'
import AuthField from '../components/AuthField'
import { toast } from '../components/ui/toast'
import { isValidEmail, loginUser } from '../lib/account'
import { safeReturnPath } from '../lib/engagement'

// ข้อความผิดของแต่ละช่อง
// ไม่ใส่คีย์แปลว่าช่องนั้นยังไม่โชว์ข้อความ
type FieldErrors = {
  email?: string
  password?: string
}

// หน้าเข้าสู่ระบบ เปิดเมื่อ url เป็น "/login"
// ทางเข้ามีสองจุด
// - ปุ่ม Log in บนแถบเมนู
// - ลิงก์ใน LoginAlert ของหน้าอ่านบทความ ซึ่งพก ?next=/post/1 มาด้วย
//
// ลำดับตามโจทย์ข้อ 4
// 1. กรอกอีเมลกับรหัสผ่าน
// 2. รูปแบบไม่ถูก โชว์ข้อความใต้ช่องนั้น ยังไม่ไปถามรายชื่อสมาชิก
// 3. ไม่พบบัญชี หรือรหัสผ่านผิด โชว์ข้อความในฟอร์มและ toast
// 4. สำเร็จแล้วไปหน้าถัดไป ถ้ามี next ที่ปลอดภัยจะกลับไปหน้านั้น
function LoginPage() {
  // ค่าในช่อง เริ่มว่าง แล้วเปลี่ยนเมื่อพิมพ์
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  // ข้อความใต้ช่อง ส่งต่อไปให้ AuthField
  const [errors, setErrors] = useState<FieldErrors>({})
  // ข้อความรวมใต้ปุ่ม ใช้คู่กับ toast เมื่อบัญชีหรือรหัสไม่ผ่าน
  const [formError, setFormError] = useState('')
  const [bannerError, setBannerError] = useState('')
  // สตริง ?next=... ที่จะต่อท้ายลิงก์ไปหน้าสมัคร
  // เริ่มว่างเพราะรอบแรกต้องตรงกับ HTML จากเซิร์ฟเวอร์ที่ยังไม่มี query
  const [nextQuery, setNextQuery] = useState('')

  // อ่าน next หลังเปิดหน้าในเบราว์เซอร์
  // เช่น มาจากหน้าอ่านจะได้ ?next=%2Fpost%2F1
  // ลิงก์ Sign up ด้านล่างใช้ค่านี้ เพื่อไม่ให้หลุดจากบทความเดิม
  useEffect(() => {
    const next = new URLSearchParams(window.location.search).get('next')
    if (next) setNextQuery(`?next=${encodeURIComponent(next)}`)
  }, [])

  // ลบข้อความผิดของช่องที่เพิ่งพิมพ์ และลบข้อความรวมใต้ปุ่ม
  // เรียกจาก onChange เพื่อไม่ให้ข้อความแดงค้างหลังจากผู้ใช้เริ่มแก้
  function clearError(field: keyof FieldErrors) {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
    setFormError('')
    setBannerError('')
  }

  // กด Log in
  // event.preventDefault กันไม่ให้เบราว์เซอร์ส่งฟอร์มแล้วโหลดหน้าเอง
  //
  // ลำดับ
  // 1. ตรวจรูปแบบในหน้าก่อน ผิดแล้วจบที่ข้อความใต้ช่อง
  // 2. รูปแบบผ่าน ส่งอีเมลกับรหัสไป loginUser ใน account.ts
  // 3. loginUser ไม่ผ่าน โชว์ข้อความใต้ช่องที่เกี่ยวข้อง และ toast มุมล่าง
  // 4. ผ่านแล้ว safeReturnPath กัน next ที่ชี้ไปนอกเว็บ แล้วเปิดหน้านั้นทั้งหน้า
  //    ใช้ location.assign ไม่ใช่แค่เปลี่ยน state
  //    เพราะเมนูอยู่คนละหน้า โหลดใหม่แล้ว useEffect ของเมนูจะอ่านชื่อที่เพิ่งจำ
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
      setBannerError('')
      return
    }

    const result = loginUser(trimmedEmail, password)
    if (!result.ok) {
      const message = result.reason === 'wrong-password' ? 'รหัสผ่านไม่ถูกต้อง' : 'ไม่พบบัญชีนี้ในระบบ'
      setErrors({
        email: result.reason === 'not-found' ? 'ไม่พบบัญชีนี้ในระบบ' : undefined,
        password: result.reason === 'wrong-password' ? 'รหัสผ่านไม่ถูกต้อง' : undefined,
      })
      setFormError(message)
      setBannerError(
        result.reason === 'wrong-password'
          ? 'รหัสผ่านไม่ถูกต้อง หรืออีเมลนี้ยังไม่มีในระบบ'
          : 'ไม่พบบัญชีนี้ในระบบ กรุณาสมัครสมาชิกก่อน',
      )
      // toast อยู่คนละชั้นกับฟอร์ม Toaster ใน App.tsx เป็นคนวาดกล่องนี้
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
        {/* noValidate ปิดกล่องตรวจของเบราว์เซอร์ เพื่อให้ข้อความผิดเป็นของ AuthField */}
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
        {/* บัญชีตัวอย่างถูกใส่โดย readUsers ใน account.ts ตอนเปิดครั้งแรก */}
        <p className="mt-4 text-center text-xs leading-5 text-mist">
          บัญชีตัวอย่าง: editor@filmhouse.local / cinema6
          <br />
          สมาชิกทั่วไป: member@filmhouse.local / cinema6
        </p>
      </div>
      {bannerError ? (
        <p className="fixed inset-x-0 bottom-0 z-40 bg-destructive px-4 py-3 text-center text-sm text-white">
          {bannerError}
        </p>
      ) : null}
    </section>
  )
}

export default LoginPage
