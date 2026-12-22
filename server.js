import fs from 'node:fs/promises'
import http from 'node:http'
import os from 'node:os'
import express from 'express'
import { getPost, queryPosts } from './src/data/moviePosts.js'

// เซิร์ฟเวอร์ของเว็บนี้
// คำสั่ง npm run dev และ npm run preview เริ่มที่ไฟล์นี้
//
// หลักการคือเรนเดอร์ฝั่งเซิร์ฟเวอร์
// คนเปิด /2026/07 จะไม่ได้ไฟล์ index.html เปล่า ๆ
// เซิร์ฟเวอร์เรียก render() ใน src/entry-server.tsx ให้ได้ HTML ของเดือนนั้น
// แล้วใส่ HTML ลงในจุดที่ index.html เว้นไว้ ก่อนส่งกลับเบราว์เซอร์
// เพราะงั้นลิงก์ตรง รีเฟรช และแชร์หน้า เห็นเนื้อหาถูกหน้าตั้งแต่รอบแรก
//
// ไฟล์นี้ไม่ได้เลือกว่าจะโชว์หนังเรื่องไหน
// มันส่ง url ต่อไปให้ entry-server แล้ว entry-server ส่งต่อให้ App และ route.ts

// production คือตอนรันไฟล์ที่สร้างแล้วในโฟลเดอร์ dist
// ตอนพัฒนาค่านี้ว่าง จึงเดินสาย Vite ที่แปลงโค้ดสด
const isProduction = process.env.NODE_ENV === 'production'
// พอร์ตมาตรฐานของโปรเจกต์นี้ เปลี่ยนได้ด้วยตัวแปร PORT โดยไม่ต้องแก้โค้ด
const port = process.env.PORT || 5173
// คำนำหน้าเส้นทาง ปกติคือ / ทั้งไซต์
// ถ้าโฮสต์วางเว็บไว้ใต้โฟลเดอร์ย่อย ให้ตั้ง BASE แล้วทุกเส้นทางจะตัดคำนำหน้านี้ออกก่อนเรนเดอร์
const base = process.env.BASE || '/'

// ตอนรันจริง อ่านแม่แบบ index.html ที่ Vite สร้างไว้ครั้งเดียวตอนเปิดเซิร์ฟเวอร์
// จะได้ไม่ต้องอ่านดิสก์ทุกครั้งที่มีคนเปิดหน้า
// ตอนพัฒนายังไม่อ่าน เพราะไฟล์ต้นทางเปลี่ยนได้ตลอด และ Vite ต้องแปลงให้ก่อน
const templateHtml = isProduction
  ? await fs.readFile('./dist/client/index.html', 'utf-8')
  : ''

// แอป Express รับคำขอ HTTP แล้วส่งเป็นฟังก์ชันถัดไปตามลำดับที่ app.use
const app = express()

// ค่าจาก query อาจมาเป็นอาร์เรย์เมื่อชื่อซ้ำ ใช้ค่าแรกเท่านั้น
function firstQuery(value) {
  if (Array.isArray(value)) return value[0]
  return value
}

// API บทความของเว็บนี้ ต้องอยู่ก่อนตัวเรนเดอร์หน้า
// ถ้าไปอยู่หลัง *all คำขอ /api/posts จะถูกส่งเป็นหน้า HTML แทน JSON
//
// GET /api/posts?page=1&limit=6&category=ข่าวหนัง&keyword=โนแลน
// คืน totalPosts, totalPages, currentPage, limit, posts, nextPage
app.get('/api/posts', (req, res) => {
  const page = Number(firstQuery(req.query.page))
  const limit = Number(firstQuery(req.query.limit))
  res.json(
    queryPosts({
      page: Number.isFinite(page) ? page : 1,
      limit: Number.isFinite(limit) ? limit : 6,
      category: firstQuery(req.query.category) || '',
      keyword: firstQuery(req.query.keyword) || '',
    }),
  )
})

// GET /api/posts/1 คืนบทความเรื่องเดียว
// ไม่เจอรหัสนั้นตอบ 404 พร้อมข้อความ ไม่ใช่หน้า HTML
app.get('/api/posts/:id', (req, res) => {
  const post = getPost(req.params.id)
  if (!post) {
    res.status(404).json({ message: 'ไม่พบบทความ' })
    return
  }
  res.json(post)
})

// ตอนพัฒนาเท่านั้น ตัวนี้คือ Vite ที่แปลง React และ CSS ให้ระหว่างมีคนเปิดหน้า
/** @type {import('vite').ViteDevServer | undefined} */
let vite
if (!isProduction) {
  // โหลด Vite เฉพาะตอนพัฒนา ตอนรันจริงไม่ต้องพึ่งตัวแปลงโค้ด
  const { createServer } = await import('vite')
  vite = await createServer({
    // ฝัง Vite เข้า Express แทนการเปิดเซิร์ฟเวอร์ Vite อีกตัว
    server: { middlewareMode: true },
    // index.html ของโปรเจกต์นี้ถูกเติมโดยโค้ดด้านล่างเอง Vite ไม่ต้องเสิร์ฟหน้าให้
    appType: 'custom',
    base,
  })
  // ให้ Vite ตอบไฟล์สคริปต์และสไตล์ก่อน เหลือคำขอหน้าเว็บไว้ให้ตัวจัดการด้านล่าง
  app.use(vite.middlewares)
} else {
  // บีบ HTML และไฟล์ประกอบก่อนส่ง หน้าถึงเร็วขึ้นโดยเนื้อหาไม่เปลี่ยน
  const compression = (await import('compression')).default
  // sirv ส่งไฟล์สำเร็จรูปใน dist/client เช่น สคริปต์ที่รวมแล้วและ CSS
  const sirv = (await import('sirv')).default
  app.use(compression())
  // extensions: [] ไม่เดาไฟล์ index ให้เอง
  // ทุกเส้นทางของหน้าจึงตกมาที่ตัวเรนเดอร์ด้านล่าง ไม่ถูกส่งเป็นไฟล์ว่าง
  app.use(base, sirv('./dist/client', { extensions: [] }))
}

// *all คือทุกเส้นทางที่ยังไม่มีไฟล์สคริปต์หรือรูปตอบไปก่อน
// / , /2026/07 และ /year/2024 เข้าฟังก์ชันนี้ทั้งหมด
app.use('*all', async (req, res) => {
  try {
    // originalUrl มี path คำค้น และ hash ตามที่เบราว์เซอร์ขอ
    // ตัด base ออกเพื่อให้ render() เห็นเส้นทางแบบ /2026/07 เหมือนตอนพัฒนา
    const url = req.originalUrl.replace(base, '')

    /** @type {string} */
    let template
    /** @type {import('./src/entry-server.ts').render} */
    let render
    if (!isProduction) {
      // อ่านเปลือกต้นฉบับทุกคำขอ เพราะระหว่างพัฒนาไฟล์อาจถูกแก้
      template = await fs.readFile('./index.html', 'utf-8')
      // ให้ Vite ฉีดสคริปต์ช่วยรีเฟรช และแปลงลิงก์ในแม่แบบให้ตรงกับเซิร์ฟเวอร์พัฒนา
      template = await vite.transformIndexHtml(url, template)
      // โหลด entry-server.tsx เป็นโมดูลสด แก้หน้าแล้วขอใหม่จะได้โค้ดล่าสุด
      render = (await vite.ssrLoadModule('/src/entry-server.tsx')).render
    } else {
      // ใช้แม่แบบที่อ่านไว้ตอนเปิดเซิร์ฟเวอร์ และฟังก์ชัน render ที่รวมเป็นไฟล์แล้ว
      template = templateHtml
      render = (await import('./dist/server/entry-server.js')).render
    }

    // ส่ง url เข้า App ผ่าน entry-server
    // ได้ html ของหน้า, head สำหรับชื่อแท็บ, และ status 200 หรือ 404
    const rendered = await render(url)

    // เติมผลเรนเดอร์ลงจุดที่ index.html เว้นไว้
    // ?? '' กันกรณีฟังก์ชันไม่ได้คืนค่า จะได้ไม่โชว์คำว่า undefined บนหน้า
    // ใส่เฉพาะจุดเว้นจริงใน head และใน #root
    // ประโยชน์: ชื่อแท็บไปอยู่ที่ <head> และเนื้อหาไปอยู่ใน #root
    // React จึงรับช่วงปุ่มกับช่องค้นได้
    // ไม่ค้นคำสั้น ๆ อย่างเดียว เพราะคำเดียวกันอยู่ในคำอธิบายด้านบนไฟล์
    // ถ้าใส่ผิดจุด เนื้อหาจะตกอยู่ในคอมเมนต์ หน้าตาเหมือนมีข้อมูล แต่กดไม่ได้
    const html = template
      .replace(/<!--app-head-->\s*<!-- สไตล์ทั้งเว็บ/, `${rendered.head ?? ''}\n    <!-- สไตล์ทั้งเว็บ`)
      .replace(`<div id="root"><!--app-html--></div>`, `<div id="root">${rendered.html ?? ''}</div>`)

    // สถานะมาจากชนิดหน้า หน้าไม่พบเป็น 404 หน้าที่มีจริงเป็น 200
    // Content-Type บอกเบราว์เซอร์ว่าคำตอบนี้คือหน้า HTML
    res.status(rendered.status ?? 200).set({ 'Content-Type': 'text/html' }).send(html)
  } catch (e) {
    // ตอนพัฒนา ให้ Vite ชี้สแตกกลับไปไฟล์ต้นทาง จะได้อ่านบรรทัดที่พังได้
    vite?.ssrFixStacktrace(e)
    console.log(e.stack)
    // ส่งข้อความผิดพลาดกลับไป ทั้งสถานะ 500 ให้รู้ว่าเซิร์ฟเวอร์เรนเดอร์ไม่สำเร็จ
    res.status(500).end(e.stack)
  }
})

// รวบรวม IPv4 ของเครื่องนี้ที่ไม่ใช่ 127.0.0.1
// ใช้พิมพ์ลิงก์ให้เปิดหน้าเดิมจากมือถือในเครือข่ายเดียวกัน
function phoneAddresses() {
  return Object.values(os.networkInterfaces())
    .flat()
    .filter((net) => net && (net.family === 'IPv4' || net.family === 4) && !net.internal)
    .map((net) => net.address)
}

// ฟังสองที่อยู่ของพอร์ตเดียวกัน
// 0.0.0.0 คือทุกช่องทาง IPv4 รวม 127.0.0.1 และ IP ที่มือถือในวงเดียวกันใช้
// ::1 คือ localhost แบบ IPv6 ซึ่ง Windows เปิดชื่อ localhost ไปทางนี้ก่อน
// ถ้าฟังแค่ IPv4 ชื่อ localhost จะตกไปหาโปรแกรมอื่นที่จอง ::1 พอร์ตเดียวกัน
let announced = false
function announce() {
  if (announced) return
  announced = true
  console.log(`Server started at http://localhost:${port}`)
  for (const address of phoneAddresses()) {
    console.log(`On a phone, open http://${address}:${port}`)
  }
}

const ipv4 = http.createServer(app)
const ipv6 = http.createServer(app)

function stopBecausePortIsTaken(err) {
  if (err.code !== 'EADDRINUSE') throw err
  console.error(
    `เปิด http://localhost:${port} ไม่ได้ เพราะมีโปรแกรมอื่นจองพอร์ตนี้อยู่\nปิดเซิร์ฟเวอร์นั้นก่อน แล้วรัน npm run dev อีกครั้ง`,
  )
  ipv4.close()
  ipv6.close()
  process.exit(1)
}

ipv4.on('error', stopBecausePortIsTaken)
ipv6.on('error', stopBecausePortIsTaken)
ipv4.listen(port, '0.0.0.0', announce)
ipv6.listen({ port, host: '::1', ipv6Only: true })
