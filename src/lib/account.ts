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
// รหัสผ่านถูกเก็บในเครื่อง เพราะต้องเทียบตอน Log in
// ไม่มีเซิร์ฟเวอร์สมาชิก จึงไม่ได้ส่งค่าออกไปไหน
//
// ใครเรียกไฟล์นี้
// - RegisterPage เรียก isValidEmail ก่อนส่ง แล้วเรียก registerUser เมื่อรูปแบบผ่าน
// - LoginPage เรียก isValidEmail ก่อนส่ง แล้วเรียก loginUser เมื่อรูปแบบผ่าน
// - NavBar เรียก readAccount ตอนเปิดหน้า และ clearAccount ตอนออกจากระบบ
// - PostEngagement เรียก readAccount เพื่อรู้ว่าไลก์หรือคอมเมนต์ได้หรือยัง

const USERS_KEY = 'film-users'
const SESSION_KEY = 'film-account'

// คนที่กำลังเข้าสู่ระบบ เมนูโชว์แค่ชื่อกับอีเมล ไม่ต้องถือรหัสผ่านไว้ในเซสชัน
export type Account = {
  name: string
  email: string
}

// สมาชิกหนึ่งคนในรายชื่อ รหัสผ่านอยู่ก้อนนี้เพื่อเทียบตอน Log in
export type StoredUser = {
  name: string
  username: string
  email: string
  password: string
}

// ค่าที่ RegisterPage ส่งเข้า registerUser หลังตรวจช่องว่างและรูปแบบแล้ว
export type RegisterInput = {
  name: string
  username: string
  email: string
  password: string
}

// ผลสมัครมีสองแบบ
// สำเร็จได้บัญชีที่เพิ่งจำไว้
// ไม่สำเร็จบอกว่าฟิลด์ไหนซ้ำ และข้อความที่จะไปโชว์ใต้ช่องนั้น
export type RegisterResult =
  | { ok: true; account: Account }
  | { ok: false; field: 'email' | 'username'; message: string }

// ผลเข้าสู่ระบบมีสองแบบ
// not-found คืออีเมลไม่มีในรายชื่อ
// wrong-password คือเจออีเมลแต่รหัสไม่ตรง
export type LoginResult =
  | { ok: true; account: Account }
  | { ok: false; reason: 'not-found' | 'wrong-password' }

// บัญชีตัวอย่างให้ลองเข้าสู่ระบบได้ทันที โดยไม่ต้องสมัครก่อน
// อีเมล editor@filmhouse.local รหัสผ่าน cinema6
// readUsers จะใส่ก้อนนี้ลงเครื่องเมื่อยังไม่มีรายชื่อ
const seedUsers: StoredUser[] = [
  {
    name: 'กองบรรณาธิการ',
    username: 'editor',
    email: 'editor@filmhouse.local',
    password: 'cinema6',
  },
]

// เซิร์ฟเวอร์ไม่มี localStorage
// ฟังก์ชันที่อ่านเครื่องต้องเช็กก่อน ไม่งั้น render ฝั่งเซิร์ฟเวอร์จะพัง
function canUseStorage() {
  return typeof localStorage !== 'undefined'
}

// ตัดช่องว่างแล้วทำให้ตัวพิมพ์เล็ก
// คนพิมพ์ Editor@Filmhouse.local กับ editor@filmhouse.local ถือว่าเป็นอีเมลเดียวกัน
function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

// ใช้ตอนเทียบชื่อผู้ใช้ซ้ำ ไม่ได้เปลี่ยนค่าที่บันทึก
// ค่าที่เก็บยังเป็นตัวที่ผู้ใช้พิมพ์ เช่น Pornchai
function normalizeUsername(username: string) {
  return username.trim().toLowerCase()
}

// กัน JSON ในเครื่องที่เสียรูป ไม่ให้หลุดเข้าเป็นสมาชิก
// ต้องมีชื่อ ชื่อผู้ใช้ อีเมล และรหัสผ่านครบทั้งสี่อย่าง
function isStoredUser(value: unknown): value is StoredUser {
  if (!value || typeof value !== 'object') return false
  const user = value as Partial<StoredUser>
  return Boolean(user.name && user.username && user.email && user.password)
}

// อ่านรายชื่อสมาชิก
// เรียกจาก findUserByEmail, findUserByUsername และ registerUser
//
// ลำดับ
// 1. อยู่บนเซิร์ฟเวอร์ คืนบัญชีตัวอย่างอย่างเดียว ไม่เขียนเครื่อง
// 2. เครื่องยังไม่มีก้อนนี้ ใส่บัญชีตัวอย่างแล้วคืนค่าเดียวกัน
// 3. อ่าน JSON ได้และเป็นอาร์เรย์ กรองเฉพาะแถวที่ครบสี่ฟิลด์
// 4. อ่านไม่ได้ หรือไม่มีแถวที่ใช้ได้ เขียนบัญชีตัวอย่างทับแล้วคืนค่าใหม่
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

// เขียนรายชื่อทั้งก้อนทับของเดิม
// registerUser เป็นคนเรียกหลังต่อสมาชิกใหม่เข้าอาร์เรย์
function writeUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

// หาสมาชิกจากอีเมล ไม่สนตัวพิมพ์ใหญ่เล็ก
// ไม่เจอคืน null ให้ loginUser ตอบว่าไม่พบบัญชี
export function findUserByEmail(email: string) {
  const target = normalizeEmail(email)
  return readUsers().find((user) => normalizeEmail(user.email) === target) ?? null
}

// หาสมาชิกจากชื่อผู้ใช้ ไม่สนตัวพิมพ์ใหญ่เล็ก
// ตอนนี้ใช้ตอนสมัครเพื่อกันชื่อซ้ำ
export function findUserByUsername(username: string) {
  const target = normalizeUsername(username)
  return readUsers().find((user) => normalizeUsername(user.username) === target) ?? null
}

// สมัครสมาชิกใหม่
// RegisterPage เรียกหลังตรวจชื่อ ชื่อผู้ใช้ อีเมล และรหัสผ่านในหน้าแล้ว
//
// ลำดับ
// 1. อ่านรายชื่อปัจจุบัน รวมบัญชีตัวอย่างถ้าเพิ่งเปิดครั้งแรก
// 2. อีเมลซ้ำ คืน field เป็น email ไม่เขียนรายชื่อ
// 3. ชื่อผู้ใช้ซ้ำ คืน field เป็น username ไม่เขียนรายชื่อ
// 4. ไม่ซ้ำ ต่อคนใหม่เข้าอาร์เรย์ แล้วเขียน film-users
// 5. จำเซสชันที่ film-account ด้วย เพื่อให้กด Continue แล้วเมนูรู้ว่าเข้าแล้ว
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
// LoginPage เรียกหลังตรวจว่าอีเมลมีรูปแบบถูก และรหัสผ่านไม่ว่าง
//
// ลำดับ
// 1. หาอีเมลใน film-users ไม่เจอตอบ not-found
// 2. เจอแต่รหัสไม่ตรงตอบ wrong-password ไม่ได้เขียนเซสชัน
// 3. ตรงทั้งคู่ เขียน film-account แล้วคืนชื่อกับอีเมลให้หน้าพาไปต่อ
export function loginUser(email: string, password: string): LoginResult {
  const user = findUserByEmail(email)
  if (!user) return { ok: false, reason: 'not-found' }
  if (user.password !== password) return { ok: false, reason: 'wrong-password' }
  const account = { name: user.name, email: user.email }
  saveAccount(account)
  return { ok: true, account }
}

// อ่านบัญชีที่กำลังเข้าสู่ระบบ
// NavBar และ PostEngagement เรียกใน useEffect ไม่ใช่ตอนเรนเดอร์รอบแรก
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
    // ค่าในเครื่องเสีย ลบทิ้งแล้วถือว่ายังไม่เข้าสู่ระบบ
    localStorage.removeItem(SESSION_KEY)
    return null
  }
}

// จำชื่อกับอีเมลหลังสมัครหรือเข้าสู่ระบบสำเร็จ
// ไม่เก็บรหัสผ่านในก้อนนี้ เพราะเมนูไม่ได้ใช้รหัสผ่าน
export function saveAccount(account: Account) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(account))
}

// ลบเฉพาะเซสชันที่กำลังเข้าอยู่ รายชื่อสมาชิกยังอยู่ในเครื่อง
export function clearAccount() {
  localStorage.removeItem(SESSION_KEY)
}

// ตรวจรูปแบบอีเมลแบบง่าย: มีตัวอักษร แล้ว @ แล้วจุด แล้วตัวอักษร
// ไม่ได้ตรวจว่าโดเมนมีอยู่จริง เพราะไม่มีเซิร์ฟเวอร์เมล
// LoginPage และ RegisterPage เรียกก่อนส่งเข้า loginUser หรือ registerUser
export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}
