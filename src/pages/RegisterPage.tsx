import { useEffect, useState, type FormEvent } from 'react'
import { CircleCheck } from 'lucide-react'
import AuthField from '../components/AuthField'
import { isValidEmail, registerUser } from '../lib/account'
import { safeReturnPath } from '../lib/engagement'

// ข้อความผิดของแต่ละช่องในฟอร์มสมัคร
// คีย์ตรงกับชื่อ state ของช่อง เพื่อให้ clearError ลบได้ทีละช่อง
type FieldErrors = {
  name?: string
  username?: string
  email?: string
  password?: string
  confirm?: string
}

// หน้าสมัครสมาชิก เปิดเมื่อ url เป็น "/register"
// ปุ่ม Sign up บนแถบเมนูชี้มาที่นี่
//
// ลำดับตามโจทย์ข้อ 2 และ 3
// 1. กรอกชื่อ ชื่อผู้ใช้ อีเมล รหัสผ่าน และยืนยันรหัสผ่าน
// 2. ข้อมูลไม่ครบหรือรูปแบบผิด โชว์ข้อความใต้ช่องนั้น แล้วยังอยู่หน้านี้
// 3. อีเมลหรือชื่อผู้ใช้ซ้ำกับบัญชีในเครื่อง โชว์คำเตือนใต้ช่องนั้น
// 4. สมัครสำเร็จ เปลี่ยนทั้งหน้าเป็น Registration success
// 5. กด Continue แล้วไปหน้าถัดไป ถ้ามาจากหน้าอ่านจะกลับไปบทความนั้น
function RegisterPage() {
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  // true แล้วไม่วาดฟอร์ม วาดหน้าสำเร็จแทน
  // ไม่ได้เก็บในที่อยู่ เพราะรีเฟรชแล้วควรกลับมาเป็นฟอร์มว่าง
  const [success, setSuccess] = useState(false)
  const [nextQuery, setNextQuery] = useState('')

  // อ่าน next หลังเปิดหน้า เหตุผลเดียวกับ LoginPage
  // ลิงก์ Log in ด้านล่างฟอร์มต้องพกค่านี้ไปด้วย
  useEffect(() => {
    const next = new URLSearchParams(window.location.search).get('next')
    if (next) setNextQuery(`?next=${encodeURIComponent(next)}`)
  }, [])

  // ลบข้อความผิดของช่องที่ผู้ใช้กำลังแก้
  // ไม่ลบช่องอื่น เพราะอาจยังผิดอยู่
  function clearError(field: keyof FieldErrors) {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  // ตรวจในหน้าก่อนเรียก registerUser
  // แยกฟังก์ชันเพราะมีห้าช่อง และข้อความของแต่ละช่องไม่เหมือนกัน
  // คืนออบเจกต์ว่างเมื่อผ่านทั้งหมด
  function validate() {
    const nextErrors: FieldErrors = {}
    const trimmedName = name.trim()
    const trimmedUsername = username.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName) nextErrors.name = 'กรุณากรอกชื่อ'
    if (!trimmedUsername) nextErrors.username = 'กรุณากรอกชื่อผู้ใช้'
    else if (trimmedUsername.length < 3) nextErrors.username = 'ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัว'
    if (!trimmedEmail) nextErrors.email = 'กรุณากรอกอีเมล'
    else if (!isValidEmail(trimmedEmail)) nextErrors.email = 'อีเมลไม่ถูกต้อง'
    if (!password) nextErrors.password = 'กรุณากรอกรหัสผ่าน'
    else if (password.length < 6) nextErrors.password = 'รหัสผ่านต้องมีอย่างน้อย 6 ตัว'
    if (!confirm) nextErrors.confirm = 'กรุณายืนยันรหัสผ่าน'
    else if (password !== confirm) nextErrors.confirm = 'รหัสผ่านทั้งสองช่องต้องตรงกัน'

    return nextErrors
  }

  // กด Sign up
  // 1. กันเบราว์เซอร์โหลดหน้าเอง
  // 2. validate ไม่ผ่าน วางข้อความใต้ช่องแล้วหยุด
  // 3. รูปแบบผ่าน ส่งค่าไป registerUser
  //    ฟังก์ชันนั้นตรวจซ้ำกับรายชื่อในเครื่อง แล้วเขียนสมาชิกกับเซสชัน
  // 4. ซ้ำ ได้ field กับ message กลับมา โชว์ใต้ช่องนั้น
  // 5. สำเร็จ เปิดหน้า Registration success ยังไม่เปลี่ยนที่อยู่
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const result = registerUser({
      name: name.trim(),
      username: username.trim(),
      email: email.trim(),
      password,
    })

    if (!result.ok) {
      setErrors({ [result.field]: result.message })
      return
    }

    setErrors({})
    setSuccess(true)
  }

  // กด Continue หลังสมัครสำเร็จ
  // safeReturnPath รับค่า next จากที่อยู่ ถ้าไม่มีหรือไม่ปลอดภัยจะได้ "/"
  // โหลดทั้งหน้าเพื่อให้เมนูอ่านชื่อที่ registerUser เพิ่งจำไว้
  function onContinue() {
    const next = safeReturnPath(new URLSearchParams(window.location.search).get('next'))
    window.location.assign(next)
  }

  if (success) {
    return (
      <section className="bg-paper px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto flex min-h-[28rem] max-w-md flex-col items-center justify-center rounded-3xl bg-sand px-6 py-12 text-center sm:px-10">
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-moss text-white">
            <CircleCheck aria-hidden="true" className="size-8" strokeWidth={2} />
          </span>
          <h1 className="mt-5 font-serif text-3xl font-semibold text-ink">Registration success</h1>
          <p className="mt-3 text-sm leading-6 text-ash">สมัครสมาชิกเรียบร้อยแล้ว กด Continue เพื่อไปยังหน้าถัดไป</p>
          <button
            type="button"
            onClick={onContinue}
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-stone px-8 text-sm text-white transition-colors hover:bg-ink"
          >
            Continue
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-paper px-4 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-md rounded-3xl bg-sand px-6 py-10 sm:px-10">
        <p className="text-center text-xs tracking-[0.16em] text-mist">ACCOUNT</p>
        <h1 className="mt-2 text-center font-serif text-3xl font-semibold text-ink">Sign up</h1>
        <p className="mt-3 text-center text-sm leading-6 text-ash">สร้างบัญชีเพื่อไลก์และแสดงความคิดเห็นในหน้าบทความ</p>
        <form className="mt-8 grid gap-4" onSubmit={onSubmit} noValidate>
          <AuthField
            id="signup-name"
            label="Name"
            name="name"
            autoComplete="name"
            value={name}
            placeholder="Full name"
            error={errors.name}
            onChange={(event) => {
              setName(event.target.value)
              clearError('name')
            }}
          />
          <AuthField
            id="signup-username"
            label="Username"
            name="username"
            autoComplete="username"
            value={username}
            placeholder="Username"
            error={errors.username}
            onChange={(event) => {
              setUsername(event.target.value)
              clearError('username')
            }}
          />
          <AuthField
            id="signup-email"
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
            id="signup-password"
            label="Password"
            type="password"
            name="password"
            autoComplete="new-password"
            value={password}
            placeholder="Password"
            error={errors.password}
            onChange={(event) => {
              setPassword(event.target.value)
              clearError('password')
            }}
          />
          <AuthField
            id="signup-confirm"
            label="Confirm password"
            type="password"
            name="confirm"
            autoComplete="new-password"
            value={confirm}
            placeholder="Confirm password"
            error={errors.confirm}
            onChange={(event) => {
              setConfirm(event.target.value)
              clearError('confirm')
            }}
          />
          <button
            type="submit"
            className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-stone px-6 text-sm text-white transition-colors hover:bg-ink"
          >
            Sign up
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-ash">
          Already have an account?{' '}
          <a href={`/login${nextQuery}`} className="font-medium text-stone underline underline-offset-2">
            Log in
          </a>
        </p>
      </div>
    </section>
  )
}

export default RegisterPage
