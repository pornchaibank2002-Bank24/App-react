import type { MoviePost, PostList } from '../lib/posts'

// ชนิดของไฟล์ moviePosts.js ให้ TypeScript รู้ว่า category เป็นหมวดของเว็บหนัง
// ตัวข้อมูลจริงยังอยู่ในไฟล์ .js เพราะ server.js ต้องอ่านได้โดยไม่ผ่านตัวแปลง TypeScript
export const posts: MoviePost[]

export function queryPosts(query?: {
  page?: number
  limit?: number
  category?: string
  keyword?: string
}): PostList

export function getPost(id: number | string): MoviePost | null
