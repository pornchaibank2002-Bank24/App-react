import { useEffect, useState, type FormEvent } from 'react'
import { Copy, Facebook, Heart, Linkedin } from 'lucide-react'
import { readAccount } from '../lib/account'
import { addComment, readComments, readLiked, toggleLiked, type PostComment } from '../lib/engagement'
import { authorInitial, formatPostDate } from '../lib/posts'
import LoginAlert from './LoginAlert'
import { toast } from './ui/toast'

// แถบไลก์ คัดลอก แชร์ และกล่องความคิดเห็นท้ายหน้าอ่านบทความ
// วางใต้เนื้อหา Markdown แล้วปรับโทนให้เข้ากับเว็บหนัง
//
// ไลก์กับส่งความคิดเห็นใช้ได้เมื่อเข้าสู่ระบบแล้ว
// ยังไม่เข้า แล้วไปกดสองปุ่มนี้ จะเปิด LoginAlert
// คัดลอกกับแชร์ไม่ต้องเข้าสู่ระบบ
//
// กดคัดลอกแล้วใส่หัวข้อ คำโปรย และเนื้อหาทั้งเรื่องลงคลิปบอร์ด
// จากนั้น Toast มุมขวาล่างบอกว่าคัดลอกแล้ว ตามโจทย์ข้อเพิ่มเติม
//
// ปุ่มแชร์เปิด Facebook, LinkedIn และ X ในแท็บใหม่
// ที่อยู่ในลิงก์แชร์คือหน้าบทความนี้
//
// อ่านไลก์ คอมเมนต์ และบัญชีใน useEffect
// เหตุผลเดียวกับเมนูบัญชี: เซิร์ฟเวอร์ไม่มี localStorage
// ถ้าวาดค่าจากเครื่องตั้งแต่รอบแรก HTML จะไม่ตรงกับเบราว์เซอร์

// ไอคอน X ไม่มีใน lucide ชุดนี้ จึงวาดตัวอักษรในปุ่มกลมให้เข้ากับปุ่มแชร์อื่น
function ShareXIcon() {
  return (
    <span aria-hidden="true" className="text-xs font-semibold">
      X
    </span>
  )
}

// รวมหัวข้อ คำโปรย และเนื้อหา Markdown เป็นข้อความเดียวสำหรับคลิปบอร์ด
function articleClipboardText(title: string, description: string, content: string) {
  return `${title}\n\n${description}\n\n${content}`
}

function PostEngagement({
  postId,
  baseLikes,
  title,
  description,
  content,
}: {
  postId: number
  baseLikes: number
  title: string
  description: string
  content: string
}) {
  // จำนวนไลก์ที่โชว์ เริ่มจากตัวเลขในบทความ แล้วบวกหนึ่งถ้าเครื่องนี้เคยกดไลก์
  const [liked, setLiked] = useState(false)
  const [likes, setLikes] = useState(baseLikes)
  // ข้อความบนปุ่มคัดลอก หลังกดจะเปลี่ยนเป็นคัดลอกแล้วชั่วครู่
  const [copied, setCopied] = useState(false)
  // ที่อยู่เต็มของหน้านี้ ใช้ตอนแชร์ เซิร์ฟเวอร์ยังไม่รู้โดเมนจึงเติมอหลังเปิดหน้า
  const [pageUrl, setPageUrl] = useState('')
  const [comments, setComments] = useState<PostComment[]>([])
  const [draft, setDraft] = useState('')
  const [alertOpen, setAlertOpen] = useState(false)

  // รันหลังเปิดหน้าในเบราว์เซอร์ และเมื่อเปลี่ยนบทความ
  // readLiked กับ readComments อ่าน localStorage จึงเรียกตรงนี้ ไม่ใช่ตอนเรนเดอร์รอบแรก
  // จำนวนไลก์ที่โชว์ = ตัวเลขในบทความ + 1 ถ้าเครื่องนี้เคยกดไลก์เรื่องนี้
  useEffect(() => {
    const alreadyLiked = readLiked(postId)
    setLiked(alreadyLiked)
    setLikes(baseLikes + (alreadyLiked ? 1 : 0))
    setComments(readComments(postId))
    setPageUrl(window.location.href)
  }, [postId, baseLikes])

  // ประตูก่อนไลก์หรือส่งความคิดเห็น
  // readAccount อ่าน film-account จาก account.ts
  // มีชื่อแล้วคืน true ให้ฟังก์ชันที่เรียกทำงานต่อ
  // ยังไม่มี เปิด LoginAlert แล้วคืน false เพื่อหยุดงานนั้น
  function requireLogin() {
    if (readAccount()) return true
    setAlertOpen(true)
    return false
  }

  // กดหัวใจ
  // ยังไม่เข้าสู่ระบบจะเปิดกล่องแจ้งแล้วไม่บันทึก
  // เข้าแล้ว toggleLiked สลับค่าใน localStorage แล้วอัปเดตตัวเลขบนปุ่ม
  function handleLike() {
    if (!requireLogin()) return
    const nextLiked = toggleLiked(postId)
    setLiked(nextLiked)
    setLikes(baseLikes + (nextLiked ? 1 : 0))
  }

  // คัดลอกด้วยช่องข้อความชั่วคราว เมื่อเบราว์เซอร์ไม่ให้ใช้ clipboard โดยตรง
  function copyWithField(text: string) {
    const field = document.createElement('textarea')
    field.value = text
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.left = '-9999px'
    document.body.appendChild(field)
    field.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(field)
    return ok
  }

  function showCopied() {
    setCopied(true)
    toast.add({
      type: 'success',
      title: 'คัดลอกแล้ว',
      description: 'เนื้อหาบทความถูกคัดลอกไปยังคลิปบอร์ดแล้ว',
    })
    window.setTimeout(() => setCopied(false), 1600)
  }

  function handleCopy() {
    const text = articleClipboardText(title, description, content)
    // เขียนช่องสำรองทันทีที่กด ก่อนคำขอคลิปบอร์ดจะตอบกลับ
    // ถ้าเขียนทีหลัง คำขอที่ถูกปฏิเสธจะทำให้การคลิกหมดอายุ แล้ววิธีสำรองก็ใช้ไม่ได้
    const fallbackOk = copyWithField(text)
    const writeText = navigator.clipboard?.writeText
    if (!writeText) {
      if (fallbackOk) showCopied()
      else showCopyError()
      return
    }
    writeText
      .call(navigator.clipboard, text)
      .then(() => showCopied())
      .catch(() => {
        if (fallbackOk) showCopied()
        else showCopyError()
      })
  }

  function showCopyError() {
    toast.add({
      type: 'error',
      title: 'คัดลอกไม่สำเร็จ',
      description: 'เบราว์เซอร์ไม่อนุญาตให้เขียนคลิปบอร์ด ลองคัดลอกด้วยมืออีกครั้ง',
    })
  }

  // กดส่งความคิดเห็น
  // 1. กันฟอร์มโหลดหน้าเอง
  // 2. ยังไม่เข้าสู่ระบบ เปิด LoginAlert แล้วหยุด
  // 3. ข้อความว่าง ไม่บันทึก
  // 4. addComment เขียนคอมเมนต์ในเครื่องด้วยชื่อจากเซสชัน แล้วคืนรายการใหม่มาวาด
  function handleComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!requireLogin()) return
    const text = draft.trim()
    if (!text) return
    const account = readAccount()
    if (!account) return
    setComments(addComment(postId, account.name, text))
    setDraft('')
  }

  const shareUrl = encodeURIComponent(pageUrl)

  return (
    <div className="border-t border-line px-5 py-6 sm:px-10">
      {/* แถบไลก์ทางซ้าย คัดลอกกับแชร์ทางขวา เหมือนรูปโจทย์ */}
      <div className="flex flex-col gap-3 rounded-2xl bg-sand px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={handleLike}
          aria-pressed={liked}
          className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 text-sm transition-colors ${
            liked ? 'border-stone bg-stone text-white' : 'border-line-strong bg-white text-stone hover:bg-paper'
          }`}
        >
          <Heart aria-hidden="true" className={`size-4 ${liked ? 'fill-current' : ''}`} />
          {likes}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-white px-4 text-sm text-stone transition-colors hover:bg-paper"
          >
            <Copy aria-hidden="true" className="size-4" />
            {copied ? 'คัดลอกแล้ว' : 'คัดลอก'}
          </button>
          <a
            href={pageUrl ? `https://www.facebook.com/share.php?u=${shareUrl}` : undefined}
            target="_blank"
            rel="noreferrer"
            aria-label="แชร์ไป Facebook"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-white text-stone transition-colors hover:bg-paper"
          >
            <Facebook aria-hidden="true" className="size-4" />
          </a>
          <a
            href={pageUrl ? `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}` : undefined}
            target="_blank"
            rel="noreferrer"
            aria-label="แชร์ไป LinkedIn"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-white text-stone transition-colors hover:bg-paper"
          >
            <Linkedin aria-hidden="true" className="size-4" />
          </a>
          <a
            href={pageUrl ? `https://www.twitter.com/share?&url=${shareUrl}` : undefined}
            target="_blank"
            rel="noreferrer"
            aria-label="แชร์ไป X"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-white text-stone transition-colors hover:bg-paper"
          >
            <ShareXIcon />
          </a>
        </div>
      </div>

      <h2 className="mt-8 text-lg font-semibold text-ink">ความคิดเห็น</h2>
      <form className="mt-3" onSubmit={handleComment}>
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="คุณคิดเห็นอย่างไรกับบทความนี้"
          aria-label="ความคิดเห็น"
          rows={4}
          className="w-full resize-y rounded-2xl border border-line-strong bg-white px-4 py-3 text-sm leading-6 text-copy outline-none placeholder:text-mist focus-visible:border-stone"
        />
        <div className="mt-3 flex justify-end">
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-stone px-6 text-sm text-white transition-colors hover:bg-ink"
          >
            ส่ง
          </button>
        </div>
      </form>

      {comments.length > 0 ? (
        <ul className="mt-6 grid gap-4">
          {comments.map((comment) => (
            <li key={comment.id} className="flex gap-3">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-stone text-xs font-semibold text-white"
              >
                {authorInitial(comment.author)}
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">
                  {comment.author}
                  <span className="ml-2 font-normal text-mist">{formatPostDate(comment.date)}</span>
                </p>
                <p className="mt-1 text-sm leading-6 text-copy">{comment.text}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-sm text-ash">ยังไม่มีความคิดเห็น เป็นคนแรกที่เล่าให้ฟังได้</p>
      )}

      <LoginAlert open={alertOpen} next={`/post/${postId}`} onClose={() => setAlertOpen(false)} />
    </div>
  )
}

export default PostEngagement
