import { useState, type FormEvent } from 'react'
import AdminLayout from '../components/AdminLayout'
import AuthField from '../components/AuthField'
import ConfirmDialog from '../components/ConfirmDialog'
import MemberLayout from '../components/MemberLayout'
import RequireAuth from '../components/RequireAuth'
import { toast } from '../components/ui/toast'
import { changePassword } from '../lib/account'

type FieldErrors = {
  current?: string
  next?: string
  confirm?: string
}

function ResetPasswordForm({ area }: { area: 'member' | 'admin' }) {
  const [current, setCurrent] = useState('')
  const [nextPassword, setNextPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [confirmOpen, setConfirmOpen] = useState(false)

  function clearError(field: keyof FieldErrors) {
    setErrors((value) => {
      if (!value[field]) return value
      const next = { ...value }
      delete next[field]
      return next
    })
  }

  function validate() {
    const nextErrors: FieldErrors = {}
    if (!current) nextErrors.current = 'กรุณากรอกรหัสผ่านปัจจุบัน'
    if (!nextPassword) nextErrors.next = 'กรุณากรอกรหัสผ่านใหม่'
    else if (nextPassword.length < 6) nextErrors.next = 'รหัสผ่านต้องมีอย่างน้อย 6 ตัว'
    if (!confirm) nextErrors.confirm = 'กรุณายืนยันรหัสผ่านใหม่'
    else if (nextPassword !== confirm) nextErrors.confirm = 'รหัสผ่านทั้งสองช่องต้องตรงกัน'
    return nextErrors
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setConfirmOpen(true)
  }

  function onConfirm() {
    const result = changePassword(current, nextPassword)
    setConfirmOpen(false)
    if (!result.ok) {
      setErrors({
        current: result.reason === 'wrong-password' ? 'รหัสผ่านปัจจุบันไม่ถูกต้อง' : 'กรุณาเข้าสู่ระบบก่อน',
      })
      return
    }
    setCurrent('')
    setNextPassword('')
    setConfirm('')
    toast.add({
      type: 'success',
      title: 'Reset password',
      description: 'เปลี่ยนรหัสผ่านเรียบร้อยแล้ว',
    })
  }

  const form = (
    <div className="rounded-3xl bg-sand px-5 py-8 sm:px-8">
      <p className="text-xs tracking-[0.16em] text-mist">{area === 'admin' ? 'ADMIN' : 'ACCOUNT'}</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold text-ink">Reset password</h1>
      <form className="mt-8 grid gap-4" onSubmit={onSubmit} noValidate>
        <AuthField
          id="current-password"
          label="Current password"
          type="password"
          name="current-password"
          autoComplete="current-password"
          value={current}
          error={errors.current}
          onChange={(event) => {
            setCurrent(event.target.value)
            clearError('current')
          }}
        />
        <AuthField
          id="new-password"
          label="New password"
          type="password"
          name="new-password"
          autoComplete="new-password"
          value={nextPassword}
          error={errors.next}
          onChange={(event) => {
            setNextPassword(event.target.value)
            clearError('next')
          }}
        />
        <AuthField
          id="confirm-password"
          label="Confirm new password"
          type="password"
          name="confirm-password"
          autoComplete="new-password"
          value={confirm}
          error={errors.confirm}
          onChange={(event) => {
            setConfirm(event.target.value)
            clearError('confirm')
          }}
        />
        <button
          type="submit"
          className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-stone px-6 text-sm text-white hover:bg-ink sm:w-48"
        >
          Reset password
        </button>
      </form>
    </div>
  )

  const dialog = (
    <ConfirmDialog
      open={confirmOpen}
      title="Reset password"
      description="ต้องการเปลี่ยนรหัสผ่านใช่หรือไม่"
      confirmLabel={area === 'admin' ? 'Reset' : 'Confirm'}
      onCancel={() => setConfirmOpen(false)}
      onConfirm={onConfirm}
    />
  )

  if (area === 'admin') {
    return (
      <AdminLayout current="reset-password">
        {form}
        {dialog}
      </AdminLayout>
    )
  }

  return (
    <MemberLayout current="reset-password">
      {form}
      {dialog}
    </MemberLayout>
  )
}

function ResetPasswordPage({ area = 'member' }: { area?: 'member' | 'admin' }) {
  const next = area === 'admin' ? '/admin/reset-password' : '/reset-password'
  return (
    <RequireAuth next={next} adminOnly={area === 'admin'}>
      {() => <ResetPasswordForm area={area} />}
    </RequireAuth>
  )
}

export default ResetPasswordPage
