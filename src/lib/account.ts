// บัญชีสมาชิกจำลองบนเบราว์เซอร์เครื่องนี้
// โจทย์ส่วนนี้ยังไม่ต่อ Backend จึงเก็บบัญชีใน localStorage แทนฐานข้อมูล
//
// มีสองก้อนในเครื่อง
// - film-users คือรายชื่อสมาชิกที่สมัครแล้ว ใช้ตรวจอีเมลซ้ำ ชื่อผู้ใช้ซ้ำ และรหัสผ่านตอนเข้าสู่ระบบ
// - film-account คือคนที่กำลังเข้าสู่ระบบอยู่ เมนูและหน้าอ่านอ่านก้อนนี้
//
// รหัสผ่านถูกเก็บในเครื่อง เพราะต้องเทียบตอน Log in
// ไม่มีเซิร์ฟเวอร์สมาชิก จึงไม่ได้ส่งค่าออกไปไหน
//
// ใครเรียกไฟล์นี้
// - RegisterPage เรียก registerUser หลังกรอกผ่าน
// - LoginPage เรียก loginUser ตอนกด Log in
// - NavBar เรียก readAccount ตอนเปิดหน้า และ clearAccount ตอนออกจากระบบ
// - PostEngagement เรียก readAccount เพื่อรู้ว่าไลก์หรือคอมเมนต์ได้หรือยัง

const USERS_KEY = 'film-users'
const SESSION_KEY = 'film-account'

export type Account = {
  name: string
  email: string
}

export type StoredUser = {
  name: string
  username: string
  email: string
  password: string
}

export type RegisterInput = {
  name: string
  username: string
  email: string
  password: string
}

export type RegisterResult =
  | { ok: true; account: Account }
  | { ok: false; field: 'email' | 'username'; message: string }

export type LoginResult =
  | { ok: true; account: Account }
  | { ok: false; reason: 'not-found' | 'wrong-password' }

// บัญชีตัวอย่างให้ลองเข้าสู่ระบบได้ทันที โดยไม่ต้องสมัครก่อน
// อีเมล editor@filmhouse.local รหัสผ่าน cinema6
const seedUsers: StoredUser[] = [
  {
    name: 'กองบรรณาธิการ',
    username: 'editor',
    email: 'editor@filmhouse.local',
    password: 'cinema6',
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

function isStoredUser(value: unknown): value is StoredUser {
  if (!value || typeof value !== 'object') return false
  const user = value as Partial<StoredUser>
  return Boolean(user.name && user.username && user.email && user.password)
}

// อ่านรายชื่อสมาชิก ถ้ายังไม่มีในเครื่อง ให้ใส่บัญชีตัวอย่างไว้ก่อน
export function readUsers(): StoredUser[] {
  if (!canUseStorage()) return [...seedUsers]
  const raw = localStorage.getItem(USERS_KEY)
  if (!raw) {
    localStorage.setItem(USERS_KEY, JSON.stringify(seedUsers))
    return [...seedUsers]
  }
  try {
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) {
      localStorage.setItem(USERS_KEY, JSON.stringify(seedUsers))
      return [...seedUsers]
    }
    const users = parsed.filter(isStoredUser)
    if (users.length === 0) {
      localStorage.setItem(USERS_KEY, JSON.stringify(seedUsers))
      return [...seedUsers]
    }
    return users
  } catch {
    localStorage.setItem(USERS_KEY, JSON.stringify(seedUsers))
    return [...seedUsers]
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

// สมัครสมาชิกใหม่ ถ้าอีเมลหรือชื่อผู้ใช้ซ้ำ จะไม่บันทึก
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
  }
  writeUsers([...users, user])
  const account = { name: user.name, email: user.email }
  saveAccount(account)
  return { ok: true, account }
}

// เข้าสู่ระบบด้วยอีเมลและรหัสผ่านที่สมัครไว้
export function loginUser(email: string, password: string): LoginResult {
  const user = findUserByEmail(email)
  if (!user) return { ok: false, reason: 'not-found' }
  if (user.password !== password) return { ok: false, reason: 'wrong-password' }
  const account = { name: user.name, email: user.email }
  saveAccount(account)
  return { ok: true, account }
}

// อ่านบัญชีที่กำลังเข้าสู่ระบบ
// บนเซิร์ฟเวอร์ไม่มี localStorage จึงคืน null หน้าจะวาดเป็นผู้ที่ยังไม่เข้าสู่ระบบ
export function readAccount(): Account | null {
  if (!canUseStorage()) return null
  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Partial<Account>
    if (!parsed.name || !parsed.email) return null
    return { name: parsed.name, email: parsed.email }
  } catch {
    localStorage.removeItem(SESSION_KEY)
    return null
  }
}

// จำชื่อกับอีเมลหลังสมัครหรือเข้าสู่ระบบสำเร็จ
export function saveAccount(account: Account) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(account))
}

// ลบเฉพาะเซสชันที่กำลังเข้าอยู่ รายชื่อสมาชิกยังอยู่ในเครื่อง
export function clearAccount() {
  localStorage.removeItem(SESSION_KEY)
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}
