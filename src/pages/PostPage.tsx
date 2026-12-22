import { useEffect, useState } from 'react'
import AuthorCard from '../components/AuthorCard'
import PostEngagement from '../components/PostEngagement'
import PostMarkdown from '../components/PostMarkdown'
import { fetchPost, formatPostDate, type MoviePost } from '../lib/posts'

// หน้าอ่านบทความ เปิดเมื่อ url เป็น /post/:postId เช่น /post/1
// App.tsx ส่งรหัสมาทาง prop postId
// initialPost คือบทความที่เซิร์ฟเวอร์หาไว้แล้ว ถ้าไม่เจอจะเป็น null
// resolved บอกว่าเซิร์ฟเวอร์ตรวจรหัสนั้นแล้ว จะได้ไม่วาดสถานะกำลังโหลดทับหน้าไม่พบ
//
// ลำดับที่เกิดขึ้น
// 1. เซิร์ฟเวอร์หาบทความจากรหัส แล้ววาดหน้านี้มาก่อน
// 2. เบราว์เซอร์รับช่วง แล้วขอ GET /api/posts/:id อีกครั้งตามรหัสในที่อยู่
// 3. ได้บทความแล้วโชว์โปสเตอร์ หัวข้อ คำโปรย เนื้อหา Markdown และการ์ดผู้เขียน
// 4. ท้ายการ์ดมีไลก์ คัดลอกเนื้อหาทั้งเรื่อง แชร์ และความคิดเห็น
// 5. ไม่เจอหรือโหลดไม่สำเร็จ โชว์ข้อความแล้วมีปุ่มกลับหน้าแรก
//
// เนื้อหาในฟิลด์ content เป็น Markdown
// PostMarkdown เป็นคนแปลงเป็นหัวข้อและย่อหน้า

type PostPhase = 'loading' | 'ready' | 'missing' | 'error'

function PostPage({
  postId,
  initialPost,
  resolved,
}: {
  postId: number
  initialPost: MoviePost | null
  resolved: boolean
}) {
  // บทความที่โชว์อยู่ เริ่มจากก้อนที่เซิร์ฟเวอร์ส่งมา
  const [post, setPost] = useState(initialPost)
  // สถานะของหน้า แยกจากตัวบทความ เพื่อให้รู้ว่ากำลังโหลด ไม่พบ หรือพัง
  const [phase, setPhase] = useState<PostPhase>(initialPost ? 'ready' : resolved ? 'missing' : 'loading')

  useEffect(() => {
    // ยกเลิกคำขอเก่าเมื่อรหัสเปลี่ยน หรือเมื่อออกจากหน้า
    const controller = new AbortController()

    // โจทย์ให้ดึงรหัสจากที่อยู่ แล้วขอข้อมูลจากเซิร์ฟเวอร์ด้วยรหัสนั้น
    fetchPost(postId, controller.signal)
      .then((result) => {
        if (result) {
          setPost(result)
          setPhase('ready')
          return
        }
        setPost(null)
        setPhase('missing')
      })
      .catch((error: unknown) => {
        // คำขอที่ถูกยกเลิกไม่ใช่ความผิดพลาดที่ต้องโชว์
        if (error instanceof DOMException && error.name === 'AbortError') return
        // ถ้าเซิร์ฟเวอร์วาดบทความไว้แล้ว ยังโชว์ก้อนนั้นต่อได้ แม้คำขอซ้ำจะพัง
        setPhase((current) => (current === 'ready' ? 'ready' : 'error'))
      })

    return () => controller.abort()
  }, [postId])

  if (phase === 'loading') {
    return (
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-16">
        <p className="text-sm text-ash">กำลังโหลดบทความ</p>
      </section>
    )
  }

  if (phase === 'missing' || phase === 'error' || !post) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-8">
        <p className="text-xs tracking-[0.16em] text-mist">ARTICLE</p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-ink">
          {phase === 'error' ? 'โหลดบทความไม่สำเร็จ' : 'ไม่พบบทความนี้'}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ash">
          {phase === 'error'
            ? 'ลองรีเฟรชหน้าอีกครั้ง หรือกลับไปเลือกบทความจากหน้าแรก'
            : 'รหัสในที่อยู่นี้ไม่มีในรายการบทความของเว็บ'}
        </p>
        <a
          href="/#articles"
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-stone px-5 text-sm text-white transition-colors hover:bg-ink"
        >
          กลับไปบทความ
        </a>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-14">
      <a href="/#articles" className="text-sm text-ash underline underline-offset-2 hover:text-ink">
        กลับไปบทความ
      </a>

      <article className="mt-5 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5">
        {/* โปสเตอร์เป็นแนวตั้ง จึงไม่ครอป วางบนพื้น sand ให้เห็นทั้งใบ */}
        <div className="bg-sand px-6 py-8 sm:px-10">
          <img
            src={post.image}
            alt={`โปสเตอร์เรื่อง ${post.title}`}
            className="mx-auto max-h-[28rem] w-auto max-w-full object-contain"
          />
        </div>

        <div className="grid gap-8 px-5 py-8 sm:px-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-sm text-ash">
              <span className="rounded-full bg-moss-soft px-3 py-1 text-sm font-semibold text-moss">{post.category}</span>
              <span>{formatPostDate(post.date)}</span>
            </div>
            <h1 className="mt-4 font-serif text-3xl leading-tight font-semibold text-ink sm:text-4xl">{post.title}</h1>
            <p className="mt-4 text-base leading-7 text-copy">{post.description}</p>
            {/* เนื้อหาเต็มอยู่ใน Markdown ไม่ใช่คำโปรยด้านบน */}
            <PostMarkdown content={post.content} />
            <a
              href={post.href}
              className="mt-8 inline-flex min-h-11 items-center rounded-full border border-stone px-5 text-sm text-stone transition-colors hover:bg-sand"
            >
              เปิดเรื่องนี้ในตารางหนัง
            </a>
          </div>
          <AuthorCard author={post.author} />
        </div>
        {/* ไลก์ คัดลอก แชร์ และความคิดเห็น อยู่ท้ายการ์ดเต็มความกว้าง */}
        <PostEngagement
          postId={post.id}
          baseLikes={post.likes}
          title={post.title}
          description={post.description}
          content={post.content}
        />
      </article>
    </section>
  )
}

export default PostPage
