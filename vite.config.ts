import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// ไฟล์ตั้งค่าตัวรวมโค้ด
// หน้าเว็บไม่ได้อ่านไฟล์นี้ตอนผู้ใช้เปิดลิงก์
// Vite อ่านตอน npm run dev และตอน npm run build
// แล้วใช้กฎด้านล่างแปลงไฟล์ใน src ให้เซิร์ฟเวอร์กับเบราว์เซอร์รันได้
//
// หลักการของโปรเจกต์นี้คือเรนเดอร์สองฝั่งจาก App ตัวเดียวกัน
// ฝั่งเซิร์ฟเวอร์สร้าง HTML ใน entry-server.tsx
// ฝั่งเบราว์เซอร์รับ HTML นั้นต่อใน entry-client.tsx
// ตัวรวมไฟล์จึงต้องให้สองฝั่งได้โค้ดตรงกัน โดยเฉพาะไอคอน

// หาที่อยู่จริงของไฟล์ไอคอนชุด ESM
// import.meta.url คือที่อยู่ของไฟล์คอนฟิกนี้
// new URL อ่านเทียบจากที่นี่ แล้ว fileURLToPath แปลงเป็นพาธที่ Windows ใช้ได้
const lucideEsm = fileURLToPath(new URL('./node_modules/lucide-react/dist/esm/lucide-react.js', import.meta.url))

// isSsrBuild เป็นจริงเฉพาะตอนสร้างก้อนฝั่งเซิร์ฟเวอร์
// คำสั่งนั้นอยู่ใน package.json ชื่อ build:server
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    // แปลง JSX ในไฟล์ .tsx ให้เป็นโค้ดที่รันได้ และต่อกับ React ตอนพัฒนา
    react(),
    // อ่าน src/index.css แล้วแปลงคลาส Tailwind เป็น CSS จริง
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // ทุกครั้งที่โค้ดเขียน import จาก 'lucide-react' ให้ใช้ไฟล์นี้ไฟล์เดียว
      // เหตุผล: แพ็กเกจไอคอนมีหลายทางเข้า
      // ถ้าเซิร์ฟเวอร์ได้ไอคอนคนละก้อนกับเบราว์เซอร์ HTML ที่วาดไว้จะไม่ตรงกับที่ React รับช่วง
      // หน้าจะเตือน hydration ไม่ตรง และไอคอนอาจกระพริบหรือหาย
      'lucide-react': lucideEsm,
    },
  },
  build: {
    // ก้อนฝั่งเบราว์เซอร์ต้องก็อปไฟล์สาธารณะไป dist/client
    // ก้อนฝั่งเซิร์ฟเวอร์เป็นแค่ฟังก์ชัน render ไม่ต้องก็อปไฟล์เหล่านั้นซ้ำ
    // จึงปิดตอน isSsrBuild และเปิดตอนสร้างไฟล์ให้เบราว์เซอร์
    copyPublicDir: !isSsrBuild,
  },
}))
