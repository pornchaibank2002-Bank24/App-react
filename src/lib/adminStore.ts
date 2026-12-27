// บทความและหมวดหมู่จำลองของหน้า Admin
// โจทย์ส่วนนี้ยังไม่ต่อ Backend จึงเก็บใน localStorage แทนฐานข้อมูล
// รายการนี้แยกจากบทความบนหน้าเว็บ เพราะโจทย์ให้โชว์ผลใน Article management ก่อน
//
// มีสองก้อนในเครื่อง
// - film-admin-categories คือหมวดหมู่ที่หน้า Category management ใช้
// - film-admin-articles คือบทความที่หน้า Article management ใช้ มีสถานะ draft หรือ published
//
// ใครเรียกไฟล์นี้
// - หน้า Article management อ่าน ค้น กรอง และลบบทความ
// - หน้าสร้าง/แก้ไขบทความบันทึก draft หรือ published
// - หน้า Category management อ่าน ค้น สร้าง แก้ และลบหมวดหมู่

import { posts } from '../data/moviePosts.js'

const CATEGORIES_KEY = 'film-admin-categories'
const ARTICLES_KEY = 'film-admin-articles'

export type ArticleStatus = 'draft' | 'published'

export type AdminCategory = {
  id: number
  name: string
}

export type AdminArticle = {
  id: number
  title: string
  category: string
  status: ArticleStatus
  thumbnail: string
  author: string
  introduction: string
  content: string
  updatedAt: string
}

export type ArticleInput = {
  title: string
  category: string
  status: ArticleStatus
  thumbnail: string
  author: string
  introduction: string
  content: string
}

const seedCategories: AdminCategory[] = [
  { id: 1, name: 'ข่าวหนัง' },
  { id: 2, name: 'รางวัล' },
  { id: 3, name: 'รายได้' },
]

function canUseStorage() {
  return typeof localStorage !== 'undefined'
}

function seedArticles(): AdminArticle[] {
  const published = posts.map((post) => ({
    id: post.id,
    title: post.title,
    category: post.category,
    status: 'published' as const,
    thumbnail: post.image,
    author: post.author,
    introduction: post.description,
    content: post.content,
    updatedAt: post.date,
  }))

  return [
    ...published,
    {
      id: 101,
      title: 'ฉบับร่าง: บันทึกกองบรรณาธิการเดือนมกราคม',
      category: 'ข่าวหนัง',
      status: 'draft',
      thumbnail: posts[0]?.image ?? '',
      author: 'กองบรรณาธิการ',
      introduction: 'ร่างบทความสรุปหนังที่กองยังเก็บไว้ในเครื่อง ยังไม่เผยแพร่บนหน้าเว็บ',
      content: '## ร่าง\n\nบทความนี้ยังเป็นฉบับร่าง ใช้ทดลองแก้ไขและกรองสถานะในหน้า Article management',
      updatedAt: '2026-12-20T00:00:00.000Z',
    },
    {
      id: 102,
      title: 'ฉบับร่าง: รวมหนังรางวัลที่ยังไม่ได้เขียนจบ',
      category: 'รางวัล',
      status: 'draft',
      thumbnail: posts[2]?.image ?? '',
      author: 'โน้ตเข้าฉาย',
      introduction: 'ร่างรายชื่อหนังเข้าชิงที่ยังรอตรวจทานก่อนเผยแพร่',
      content: '## ร่าง\n\nใช้ทดลองค้นหาและกรองหมวดหมู่ในหน้า Article management',
      updatedAt: '2026-12-22T00:00:00.000Z',
    },
  ]
}

function readJson<T>(key: string, fallback: T): T {
  if (!canUseStorage()) return fallback
  const raw = localStorage.getItem(key)
  if (!raw) {
    localStorage.setItem(key, JSON.stringify(fallback))
    return fallback
  }
  try {
    return JSON.parse(raw) as T
  } catch {
    localStorage.setItem(key, JSON.stringify(fallback))
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

function normalizeCategory(value: unknown): AdminCategory | null {
  if (!value || typeof value !== 'object') return null
  const category = value as Partial<AdminCategory>
  if (!Number.isInteger(category.id) || !category.name?.trim()) return null
  return { id: Number(category.id), name: category.name.trim() }
}

function normalizeArticle(value: unknown): AdminArticle | null {
  if (!value || typeof value !== 'object') return null
  const article = value as Partial<AdminArticle>
  if (!Number.isInteger(article.id) || !article.title?.trim()) return null
  const status: ArticleStatus = article.status === 'draft' ? 'draft' : 'published'
  return {
    id: Number(article.id),
    title: article.title.trim(),
    category: article.category?.trim() || 'ข่าวหนัง',
    status,
    thumbnail: typeof article.thumbnail === 'string' ? article.thumbnail : '',
    author: article.author?.trim() || 'กองบรรณาธิการ',
    introduction: article.introduction?.trim() || '',
    content: article.content?.trim() || '',
    updatedAt: article.updatedAt || new Date().toISOString(),
  }
}

export function readCategories(): AdminCategory[] {
  const fallback = seedCategories.map((category) => ({ ...category }))
  const parsed = readJson<unknown>(CATEGORIES_KEY, fallback)
  if (!Array.isArray(parsed)) {
    writeJson(CATEGORIES_KEY, fallback)
    return fallback
  }
  const categories = parsed.map(normalizeCategory).filter((item): item is AdminCategory => Boolean(item))
  if (categories.length === 0) {
    writeJson(CATEGORIES_KEY, fallback)
    return fallback
  }
  return categories
}

export function readArticles(): AdminArticle[] {
  const fallback = seedArticles()
  const parsed = readJson<unknown>(ARTICLES_KEY, fallback)
  if (!Array.isArray(parsed)) {
    writeJson(ARTICLES_KEY, fallback)
    return fallback
  }
  const articles = parsed.map(normalizeArticle).filter((item): item is AdminArticle => Boolean(item))
  if (articles.length === 0) {
    writeJson(ARTICLES_KEY, fallback)
    return fallback
  }
  return articles
}

export function getArticle(id: number) {
  return readArticles().find((article) => article.id === id) ?? null
}

export function getCategory(id: number) {
  return readCategories().find((category) => category.id === id) ?? null
}

function nextId(items: { id: number }[]) {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1
}

function sameName(left: string, right: string) {
  return left.trim().toLowerCase() === right.trim().toLowerCase()
}

export function saveArticle(input: ArticleInput, id?: number) {
  const articles = readArticles()
  const next: AdminArticle = {
    id: id ?? nextId(articles),
    title: input.title.trim(),
    category: input.category.trim(),
    status: input.status,
    thumbnail: input.thumbnail,
    author: input.author.trim(),
    introduction: input.introduction.trim(),
    content: input.content.trim(),
    updatedAt: new Date().toISOString(),
  }

  const exists = articles.some((article) => article.id === next.id)
  const list = exists ? articles.map((article) => (article.id === next.id ? next : article)) : [next, ...articles]
  writeJson(ARTICLES_KEY, list)
  return next
}

export function deleteArticle(id: number) {
  writeJson(
    ARTICLES_KEY,
    readArticles().filter((article) => article.id !== id),
  )
}

export function saveCategory(name: string, id?: number) {
  const categories = readCategories()
  const trimmed = name.trim()
  const duplicated = categories.some((category) => sameName(category.name, trimmed) && category.id !== id)
  if (duplicated) return { ok: false as const, message: 'ชื่อหมวดหมู่นี้มีอยู่แล้ว' }

  if (id) {
    const current = categories.find((category) => category.id === id)
    if (!current) return { ok: false as const, message: 'ไม่พบหมวดหมู่นี้' }
    const next = categories.map((category) => (category.id === id ? { ...category, name: trimmed } : category))
    writeJson(CATEGORIES_KEY, next)
    if (current.name !== trimmed) {
      writeJson(
        ARTICLES_KEY,
        readArticles().map((article) => (article.category === current.name ? { ...article, category: trimmed } : article)),
      )
    }
    return { ok: true as const, category: { id, name: trimmed } }
  }

  const category = { id: nextId(categories), name: trimmed }
  writeJson(CATEGORIES_KEY, [...categories, category])
  return { ok: true as const, category }
}

export function deleteCategory(id: number) {
  const category = getCategory(id)
  if (!category) return { ok: false as const, message: 'ไม่พบหมวดหมู่นี้' }
  const used = readArticles().some((article) => article.category === category.name)
  if (used) return { ok: false as const, message: 'ยังมีบทความใช้หมวดหมู่นี้อยู่ จึงลบไม่ได้' }
  writeJson(
    CATEGORIES_KEY,
    readCategories().filter((item) => item.id !== id),
  )
  return { ok: true as const }
}

export function filterArticles(options: { keyword: string; status: string; category: string }) {
  const keyword = options.keyword.trim().toLowerCase()
  return readArticles().filter((article) => {
    const matchKeyword =
      !keyword ||
      `${article.title} ${article.introduction} ${article.author} ${article.category}`.toLowerCase().includes(keyword)
    const matchStatus = !options.status || options.status === 'all' || article.status === options.status
    const matchCategory = !options.category || options.category === 'all' || article.category === options.category
    return matchKeyword && matchStatus && matchCategory
  })
}

export function filterCategories(keyword: string) {
  const query = keyword.trim().toLowerCase()
  return readCategories().filter((category) => !query || category.name.toLowerCase().includes(query))
}
