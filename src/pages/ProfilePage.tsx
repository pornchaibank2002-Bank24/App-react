import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import AdminLayout from '../components/AdminLayout'
import AuthField from '../components/AuthField'
import MemberLayout from '../components/MemberLayout'
import RequireAuth from '../components/RequireAuth'
import UserAvatar from '../components/UserAvatar'
import { toast } from '../components/ui/toast'
import { isValidEmail, updateProfile, type Account } from '../lib/account'

type FieldErrors = {
  name?: string
  username?: string
  email?: string
  avatar?: string
  bio?: string
}

const MAX_AVATAR_BYTES = 800 * 1024

function ProfileForm({ account, area }: { account: Account; area: 'member' | 'admin' }) {
  const [name, setName] = useState(account.name)
  const [username, setUsername] = useState(account.username)
  const [email, setEmail] = useState(account.email)
  const [bio, setBio] = useState(account.bio)
  const [avatar, setAvatar] = useState<string | null>(account.avatar)
  const [errors, setErrors] = useState<FieldErrors>({})

  useEffect(() => {
    setName(account.name)
    setUsername(account.username)
    setEmail(account.email)
    setBio(account.bio)
    setAvatar(account.avatar)
  }, [account])

  function clearError(field: keyof FieldErrors) {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function onPickAvatar(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrors((current) => ({ ...current, avatar: 'กรุณาเลือกไฟล์รูปภาพ' }))
      return
    }
    if (file.size > MAX_AVATAR_BYTES) {
      setErrors((current) => ({ ...current, avatar: 'รูปต้องมีขนาดไม่เกิน 800KB' }))
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatar(reader.result)
        clearError('avatar')
      }
    }
    reader.readAsDataURL(file)
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: FieldErrors = {}
    if (!name.trim()) nextErrors.name = 'กรุณากรอกชื่อ'
    if (!username.trim()) nextErrors.username = 'กรุณากรอกชื่อผู้ใช้'
    else if (username.trim().length < 3) nextErrors.username = 'ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัว'
    if (!email.trim()) nextErrors.email = 'กรุณากรอกอีเมล'
    else if (!isValidEmail(email)) nextErrors.email = 'อีเมลไม่ถูกต้อง'
    if (bio.trim().length > 160) nextErrors.bio = 'Bio ต้องไม่เกิน 160 ตัวอักษร'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const result = updateProfile({
      name: name.trim(),
      username: username.trim(),
      email: email.trim(),
      avatar,
      bio: bio.trim(),
    })
    if (!result.ok) {
      setErrors({ [result.field]: result.message })
      return
    }

    setErrors({})
    toast.add({
      type: 'success',
      title: 'Saved profile',
      description: 'บันทึกข้อมูลโปรไฟล์เรียบร้อยแล้ว',
    })
  }

  const form = (
    <div className="rounded-3xl bg-sand px-5 py-8 sm:px-8">
      <p className="text-xs tracking-[0.16em] text-mist">{area === 'admin' ? 'ADMIN' : 'ACCOUNT'}</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold text-ink">Profile</h1>
      <form className="mt-8 grid gap-5" onSubmit={onSubmit} noValidate>
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center">
          <UserAvatar src={avatar} name={name} size="lg" />
          <div className="grid gap-2">
            <label className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-white px-4 text-sm text-stone hover:bg-paper">
              Upload profile picture
              <input type="file" accept="image/*" className="sr-only" onChange={onPickAvatar} />
            </label>
            {avatar ? (
              <button
                type="button"
                className="text-left text-xs text-ash underline underline-offset-2"
                onClick={() => setAvatar(null)}
              >
                ใช้รูปเริ่มต้น
              </button>
            ) : (
              <p className="text-xs text-mist">ยังไม่มีรูป จะแสดงรูปเริ่มต้น</p>
            )}
            {errors.avatar ? <p className="text-xs text-destructive">{errors.avatar}</p> : null}
          </div>
        </div>

        <AuthField
          id="profile-name"
          label="Name"
          name="name"
          autoComplete="name"
          value={name}
          error={errors.name}
          onChange={(event) => {
            setName(event.target.value)
            clearError('name')
          }}
        />
        <AuthField
          id="profile-username"
          label="Username"
          name="username"
          autoComplete="username"
          value={username}
          error={errors.username}
          onChange={(event) => {
            setUsername(event.target.value)
            clearError('username')
          }}
        />
        <AuthField
          id="profile-email"
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          error={errors.email}
          onChange={(event) => {
            setEmail(event.target.value)
            clearError('email')
          }}
        />
        <label className="grid gap-1.5 text-left text-sm text-copy" htmlFor="profile-bio">
          Bio
          <textarea
            id="profile-bio"
            name="bio"
            value={bio}
            rows={4}
            onChange={(event) => {
              setBio(event.target.value)
              clearError('bio')
            }}
            className={`rounded-3xl border bg-white px-4 py-3 text-sm text-ink outline-none ${
              errors.bio ? 'border-destructive' : 'border-line'
            }`}
          />
          {errors.bio ? <span className="text-xs leading-5 text-destructive">{errors.bio}</span> : null}
        </label>
        <button
          type="submit"
          className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-stone px-6 text-sm text-white hover:bg-ink sm:w-40"
        >
          Save
        </button>
      </form>
    </div>
  )

  if (area === 'admin') return <AdminLayout current="profile">{form}</AdminLayout>
  return <MemberLayout current="profile">{form}</MemberLayout>
}

function ProfilePage({ area = 'member' }: { area?: 'member' | 'admin' }) {
  const next = area === 'admin' ? '/admin/profile' : '/profile'
  return (
    <RequireAuth next={next} adminOnly={area === 'admin'}>
      {(account) => <ProfileForm account={account} area={area} />}
    </RequireAuth>
  )
}

export default ProfilePage
