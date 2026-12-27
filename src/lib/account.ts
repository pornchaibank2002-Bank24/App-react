// บัญชีสมาชิกจำลองบนเบราว์เซอร์เครื่องนี้
// โจทย์ส่วนนี้ยังไม่ต่อ Backend จึงเก็บบัญชีใน localStorage แทนฐานข้อมูล
//
// มีสองก้อนในเครื่อง แยกกันเพราะหน้าที่ต่างกัน
// - film-users คือรายชื่อสมาชิกที่สมัครแล้ว ใช้ตรวจอีเมลซ้ำ ชื่อผู้ใช้ซ้ำ และรหัสผ่านตอนเข้าสู่ระบบ
// - film-account คือคนที่กำลังเข้าสู่ระบบอยู่ เมนูและหน้าอ่านอ่านก้อนนี้
//
// ออกจากระบบลบเฉพาะ film-account
// รายชื่อใน film-users ยังอยู่ จึงเข้าสู่ระบบด้วยอีเมลเดิมได้อีก
//
// รหัสผ่านถูกเก็บในเครื่อง เพราะต้องเทียบตอน Log in และตอนเปลี่ยนรหัสผ่าน
// ไม่มีเซิร์ฟเวอร์สมาชิก จึงไม่ได้ส่งค่าออกไปไหน
//
// ใครเรียกไฟล์นี้
// - RegisterPage เรียก isValidEmail ก่อนส่ง แล้วเรียก registerUser เมื่อรูปแบบผ่าน
// - LoginPage เรียก isValidEmail ก่อนส่ง แล้วเรียก loginUser เมื่อรูปแบบผ่าน
// - NavBar เรียก readAccount ตอนเปิดหน้า และ clearAccount ตอนออกจากระบบ
// - PostEngagement เรียก readAccount เพื่อรู้ว่าไลก์หรือคอมเมนต์ได้หรือยัง
// - ProfilePage เรียก updateProfile เมื่อกดบันทึก รวมช่อง Bio ตามหน้า Admin
// - ResetPasswordPage เรียก changePassword หลังยืนยันในกล่อง

const USERS_KEY = 'film-users'
const SESSION_KEY = 'film-account'
export const ACCOUNT_EVENT = 'film-account-changed'

export type UserRole = 'admin' | 'member'

// คนที่กำลังเข้าสู่ระบบ เมนูใช้ชื่อ อีเมล รูป และบทบาท
// ไม่ถือรหัสผ่านไว้ในเซสชัน
export type Account = {
  name: string
  username: string
  email: string
  avatar: string | null
  bio: string
  role: UserRole
}

// สมาชิกหนึ่งคนในรายชื่อ รหัสผ่านอยู่ก้อนนี้เพื่อเทียบตอน Log in
export type StoredUser = {
  name: string
  username: string
  email: string
  password: string
  avatar: string | null
  bio: string
  role: UserRole
}

// ค่าที่ RegisterPage ส่งเข้า registerUser หลังตรวจช่องว่างและรูปแบบแล้ว
export type RegisterInput = {
  name: string
  username: string
  email: string
  password: string
}

export type ProfileInput = {
  name: string
  username: string
  email: string
  avatar: string | null
  bio: string
}

// ผลสมัครมีสองแบบ
// สำเร็จได้บัญชีที่เพิ่งจำไว้
// ไม่สำเร็จบอกว่าฟิลด์ไหนซ้ำ และข้อความที่จะไปโชว์ใต้ช่องนั้น
export type RegisterResult =
  | { ok: true; account: Account }
  | { ok: false; field: 'email' | 'username'; message: string }

export type ProfileResult =
  | { ok: true; account: Account }
  | { ok: false; field: 'email' | 'username'; message: string }

// ผลเข้าสู่ระบบมีสองแบบ
// not-found คืออีเมลไม่มีในรายชื่อ
// wrong-password คือเจออีเมลแต่รหัสไม่ตรง
export type LoginResult =
  | { ok: true; account: Account }
  | { ok: false; reason: 'not-found' | 'wrong-password' }

export type PasswordResult =
  | { ok: true }
  | { ok: false; reason: 'no-session' | 'wrong-password' }

// บัญชีตัวอย่างให้ลองเข้าสู่ระบบได้ทันที โดยไม่ต้องสมัครก่อน
// แอดมิน: editor@filmhouse.local / cinema6
// สมาชิก: member@filmhouse.local / cinema6
const seedUsers: StoredUser[] = [
  {
    name: 'กองบรรณาธิการ',
    username: 'editor',
    email: 'editor@filmhouse.local',
    password: 'cinema6',
    avatar: null,
    bio: 'กองบรรณาธิการเว็บหนังต่างประเทศปี 2026',
    role: 'admin',
  },
  {
    name: 'สมาชิกตัวอย่าง',
    username: 'member',
    email: 'member@filmhouse.local',
    password: 'cinema6',
    avatar: null,
    bio: '',
    role: 'member',
  },
]

function canUseStorage() {
  return typeof localStorage !== 'undefined'
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

function normalizeUsername(username: string) {
  return username.trim().toLowerCase()
}

function notifyAccountChanged() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new Event(ACCOUNT_EVENT))
}

// บัญชีเก่าในเครื่องอาจยังไม่มี avatar หรือ role
// เติมอีเมลแอดมินตัวอย่างให้เป็น admin เพื่อให้เมนู Admin panel โผล่ได้
function normalizeUser(value: unknown): StoredUser | null {
  if (!value || typeof value !== 'object') return null
  const user = value as Partial<StoredUser>
  if (!user.name || !user.username || !user.email || !user.password) return null
  const email = user.email.trim()
  const role: UserRole =
    user.role === 'admin' || normalizeEmail(email) === 'editor@filmhouse.local' ? 'admin' : 'member'
  return {
    name: user.name.trim(),
    username: user.username.trim(),
    email,
    password: user.password,
    avatar: typeof user.avatar === 'string' && user.avatar ? user.avatar : null,
    bio: typeof user.bio === 'string' ? user.bio : '',
    role,
  }
}

function toAccount(user: StoredUser): Account {
  return {
    name: user.name,
    username: user.username,
    email: user.email,
    avatar: user.avatar,
    bio: user.bio,
    role: user.role,
  }
}

function mergeSeedUsers(users: StoredUser[]) {
  const next = [...users]
  for (const seed of seedUsers) {
    const exists = next.some((user) => normalizeEmail(user.email) === normalizeEmail(seed.email))
    if (!exists) next.push({ ...seed })
  }
  return next
}

export function readUsers(): StoredUser[] {
  if (!canUseStorage()) return seedUsers.map((user) => ({ ...user }))
  const raw = localStorage.getItem(USERS_KEY)
  if (!raw) {
    localStorage.setItem(USERS_KEY, JSON.stringify(seedUsers))
    return seedUsers.map((user) => ({ ...user }))
  }
  try {
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) {
      localStorage.setItem(USERS_KEY, JSON.stringify(seedUsers))
      return seedUsers.map((user) => ({ ...user }))
    }
    const users = mergeSeedUsers(parsed.map(normalizeUser).filter((user): user is StoredUser => Boolean(user)))
    if (users.length === 0) {
      localStorage.setItem(USERS_KEY, JSON.stringify(seedUsers))
      return seedUsers.map((user) => ({ ...user }))
    }
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    return users
  } catch {
    localStorage.setItem(USERS_KEY, JSON.stringify(seedUsers))
    return seedUsers.map((user) => ({ ...user }))
  }
}

function writeUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function findUserByEmail(email: string) {
  const target = normalizeEmail(email)
  return readUsers().find((user) => normalizeEmail(user.email) === target) ?? null
}

export function findUserByUsername(username: string) {
  const target = normalizeUsername(username)
  return readUsers().find((user) => normalizeUsername(user.username) === target) ?? null
}

export function registerUser(input: RegisterInput): RegisterResult {
  const users = readUsers()
  const email = normalizeEmail(input.email)
  const username = normalizeUsername(input.username)

  if (users.some((user) => normalizeEmail(user.email) === email)) {
    return { ok: false, field: 'email', message: 'อีเมลนี้ถูกใช้งานแล้ว' }
  }
  if (users.some((user) => normalizeUsername(user.username) === username)) {
    return { ok: false, field: 'username', message: 'ชื่อผู้ใช้นี้ถูกใช้งานแล้ว' }
  }

  const user: StoredUser = {
    name: input.name.trim(),
    username: input.username.trim(),
    email: input.email.trim(),
    password: input.password,
    avatar: null,
    bio: '',
    role: 'member',
  }
  writeUsers([...users, user])
  const account = toAccount(user)
  saveAccount(account)
  return { ok: true, account }
}

export function loginUser(email: string, password: string): LoginResult {
  const user = findUserByEmail(email)
  if (!user) return { ok: false, reason: 'not-found' }
  if (user.password !== password) return { ok: false, reason: 'wrong-password' }
  const account = toAccount(user)
  saveAccount(account)
  return { ok: true, account }
}

// อ่านบัญชีที่กำลังเข้าสู่ระบบ
// ใช้รายชื่อใน film-users เป็นหลัก เพื่อให้ชื่อและรูปหลังแก้โปรไฟล์ตรงกับเมนู
export function readAccount(): Account | null {
  if (!canUseStorage()) return null
  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Partial<Account>
    if (!parsed.email) return null
    const user = findUserByEmail(parsed.email)
    if (!user) {
      localStorage.removeItem(SESSION_KEY)
      return null
    }
    return toAccount(user)
  } catch {
    localStorage.removeItem(SESSION_KEY)
    return null
  }
}

export function saveAccount(account: Account) {
  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      name: account.name,
      username: account.username,
      email: account.email,
      avatar: account.avatar,
      bio: account.bio,
      role: account.role,
    }),
  )
  notifyAccountChanged()
}

export function clearAccount() {
  localStorage.removeItem(SESSION_KEY)
  notifyAccountChanged()
}

export function updateProfile(input: ProfileInput): ProfileResult {
  const session = readAccount()
  if (!session) return { ok: false, field: 'email', message: 'กรุณาเข้าสู่ระบบก่อน' }

  const users = readUsers()
  const currentEmail = normalizeEmail(session.email)
  const nextEmail = normalizeEmail(input.email)
  const nextUsername = normalizeUsername(input.username)

  if (users.some((user) => normalizeEmail(user.email) === nextEmail && normalizeEmail(user.email) !== currentEmail)) {
    return { ok: false, field: 'email', message: 'อีเมลนี้ถูกใช้งานแล้ว' }
  }
  if (
    users.some(
      (user) =>
        normalizeUsername(user.username) === nextUsername && normalizeEmail(user.email) !== currentEmail,
    )
  ) {
    return { ok: false, field: 'username', message: 'ชื่อผู้ใช้นี้ถูกใช้งานแล้ว' }
  }

  const nextUsers = users.map((user) => {
    if (normalizeEmail(user.email) !== currentEmail) return user
    return {
      ...user,
      name: input.name.trim(),
      username: input.username.trim(),
      email: input.email.trim(),
      avatar: input.avatar,
      bio: input.bio.trim(),
    }
  })
  writeUsers(nextUsers)
  const updated = nextUsers.find((user) => normalizeEmail(user.email) === nextEmail)
  if (!updated) return { ok: false, field: 'email', message: 'บันทึกโปรไฟล์ไม่สำเร็จ' }
  const account = toAccount(updated)
  saveAccount(account)
  return { ok: true, account }
}

export function changePassword(currentPassword: string, nextPassword: string): PasswordResult {
  const session = readAccount()
  if (!session) return { ok: false, reason: 'no-session' }
  const users = readUsers()
  const currentEmail = normalizeEmail(session.email)
  const user = users.find((item) => normalizeEmail(item.email) === currentEmail)
  if (!user) return { ok: false, reason: 'no-session' }
  if (user.password !== currentPassword) return { ok: false, reason: 'wrong-password' }

  writeUsers(
    users.map((item) => (normalizeEmail(item.email) === currentEmail ? { ...item, password: nextPassword } : item)),
  )
  return { ok: true }
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function loginPath(next: string) {
  return `/login?next=${encodeURIComponent(next)}`
}
