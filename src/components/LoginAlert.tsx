import { X } from 'lucide-react'

// กล่องแจ้งเมื่อยังไม่เข้าสู่ระบบ แล้วไปกดไลก์หรือส่งความคิดเห็น
// ตามโจทย์ข้อ 2 ต้องขึ้น Alert Dialog ให้ไปเข้าสู่ระบบก่อน
//
// next คือที่อยู่หน้าอ่าน เช่น /post/2
// ปุ่มสมัครและเข้าสู่ระบบพกค่านี้ไปด้วย หลังเข้าแล้วจะกลับมาหน้าบทความเดิม
function LoginAlert({
  open,
  next,
  onClose,
}: {
  open: boolean
  next: string
  onClose: () => void
}) {
  if (!open) return null

  const loginHref = `/login?next=${encodeURIComponent(next)}`
  const registerHref = `/register?next=${encodeURIComponent(next)}`

  return (
    // พื้นหลังทึบคลุมทั้งจอ กดพื้นหลังแล้วปิดกล่องได้
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 px-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-alert-title"
        className="relative w-full max-w-sm rounded-3xl bg-white px-6 py-8 text-center shadow-lg"
        // กันคลิกในกล่องไปโดนพื้นหลังแล้วปิดโดยไม่ตั้งใจ
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="ปิด"
          onClick={onClose}
          className="absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full text-ash transition-colors hover:bg-sand"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
        <h2 id="login-alert-title" className="font-serif text-2xl leading-tight font-semibold text-ink">
          เข้าสู่ระบบเพื่อดำเนินการต่อ
        </h2>
        <p className="mt-3 text-sm leading-6 text-ash">ไลก์และส่งความคิดเห็นได้เมื่อเข้าสู่ระบบแล้ว</p>
        <a
          href={registerHref}
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-stone px-6 text-sm text-white transition-colors hover:bg-ink"
        >
          สร้างบัญชี
        </a>
        <p className="mt-4 text-sm text-ash">
          มีบัญชีแล้ว?{' '}
          <a href={loginHref} className="font-medium text-stone underline underline-offset-2">
            เข้าสู่ระบบ
          </a>
        </p>
      </div>
    </div>
  )
}

export default LoginAlert
