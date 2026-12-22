import type { MoviePost, PostList } from './posts'

// ข้อมูลที่เซิร์ฟเวอร์ฝังไว้ในหน้า ก่อน React ในเบราว์เซอร์รับช่วง
// หน้าแรกได้รายการบทความหน้าแรก
// หน้าอ่านได้บทความหนึ่งเรื่อง หรือ null ถ้าไม่เจอรหัสนั้น
// หน้าอื่นได้ kind เป็น none
export type Boot =
  | { kind: 'none' }
  | { kind: 'home'; list: PostList }
  | { kind: 'post'; postId: number; post: MoviePost | null }
