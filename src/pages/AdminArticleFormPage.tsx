import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import AdminLayout from '../components/AdminLayout'
import RequireAuth from '../components/RequireAuth'
import { setAdminFlash } from '../lib/adminFlash'
import { getArticle, readCategories, saveArticle, type AdminCategory, type ArticleStatus } from '../lib/adminStore'

const MAX_THUMBNAIL_BYTES = 800 * 1024

type FieldErrors = {
  thumbnail?: string
  category?: string
  author?: string
  title?: string
  introduction?: string
  content?: string
}

function ArticleForm({ articleId }: { articleId?: number }) {
  const [categories, setCategories] = useState<AdminCategory[]>([])
  const [thumbnail, setThumbnail] = useState('')
  const [category, setCategory] = useState('')
  const [author, setAuthor] = useState('')
  const [title, setTitle] = useState('')
  const [introduction, setIntroduction] = useState('')
  const [content, setContent] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [missing, setMissing] = useState(false)
  const [ready, setReady] = useState(false)
  const isEdit = Boolean(articleId)

  useEffect(() => {
    const nextCategories = readCategories()
    setCategories(nextCategories)
    if (articleId) {
      const article = getArticle(articleId)
      if (!article) {
        setMissing(true)
        setReady(true)
        return
      }
      setThumbnail(article.thumbnail)
      setCategory(article.category)
      setAuthor(article.author)
      setTitle(article.title)
      setIntroduction(article.introduction)
      setContent(article.content)
    } else {
      setCategory(nextCategories[0]?.name ?? '')
    }
    setReady(true)
  }, [articleId])

  function clearError(field: keyof FieldErrors) {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function onPickThumbnail(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrors((current) => ({ ...current, thumbnail: 'กรุณาเลือกไฟล์รูปภาพ' }))
      return
    }
    if (file.size > MAX_THUMBNAIL_BYTES) {
      setErrors((current) => ({ ...current, thumbnail: 'รูปต้องมีขนาดไม่เกิน 800KB' }))
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setThumbnail(reader.result)
        clearError('thumbnail')
      }
    }
    reader.readAsDataURL(file)
  }

  function validate() {
    const nextErrors: FieldErrors = {}
    if (!thumbnail) nextErrors.thumbnail = 'กรุณาอัปโหลดรูป thumbnail'
    if (!category) nextErrors.category = 'กรุณาเลือกหมวดหมู่'
    if (!author.trim()) nextErrors.author = 'กรุณากรอกชื่อผู้เขียน'
    if (!title.trim()) nextErrors.title = 'กรุณากรอกหัวข้อ'
    if (!introduction.trim()) nextErrors.introduction = 'กรุณากรอกคำโปรย'
    if (!content.trim()) nextErrors.content = 'กรุณากรอกเนื้อหา'
    return nextErrors
  }

  function save(status: ArticleStatus) {
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    saveArticle(
      {
        title,
        category,
        status,
        thumbnail,
        author,
        introduction,
        content,
      },
      articleId,
    )
    setAdminFlash({
      title: isEdit ? 'Edit article' : 'Create article',
      description:
        status === 'draft'
          ? isEdit
            ? 'บันทึกบทความเป็น draft แล้ว'
            : 'สร้างบทความเป็น draft แล้ว'
          : isEdit
            ? 'บันทึกและเผยแพร่บทความแล้ว'
            : 'สร้างและเผยแพร่บทความแล้ว',
    })
    window.location.assign('/admin')
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
  }

  if (!ready) {
    return (
      <AdminLayout current="articles">
        <p className="text-sm text-ash">กำลังโหลดฟอร์มบทความ...</p>
      </AdminLayout>
    )
  }

  if (missing) {
    return (
      <AdminLayout current="articles">
        <div className="rounded-3xl bg-sand px-5 py-8 sm:px-8">
          <h1 className="font-serif text-3xl font-semibold text-ink">ไม่พบบทความ</h1>
          <a href="/admin" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-stone px-5 text-sm text-white">
            กลับไป Article management
          </a>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout current="articles">
      <div className="rounded-3xl bg-sand px-5 py-8 sm:px-8">
        <p className="text-xs tracking-[0.16em] text-mist">ADMIN</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-ink">{isEdit ? 'Edit article' : 'Create article'}</h1>

        <form className="mt-8 grid gap-5" onSubmit={onSubmit} noValidate>
          <div className="grid gap-2">
            <p className="text-sm text-copy">Thumbnail</p>
            {thumbnail ? (
              <img src={thumbnail} alt="ตัวอย่าง thumbnail" className="h-48 w-full rounded-3xl object-cover" />
            ) : (
              <div className="flex h-48 items-center justify-center rounded-3xl bg-white text-sm text-mist">
                ยังไม่มีรูป thumbnail
              </div>
            )}
            <label className="inline-flex min-h-11 w-fit cursor-pointer items-center justify-center rounded-full border border-line-strong bg-white px-4 text-sm text-stone hover:bg-paper">
              Upload thumbnail
              <input type="file" accept="image/*" className="sr-only" onChange={onPickThumbnail} />
            </label>
            {errors.thumbnail ? <p className="text-xs text-destructive">{errors.thumbnail}</p> : null}
          </div>

          <label className="grid gap-1.5 text-sm text-copy">
            Category
            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value)
                clearError('category')
              }}
              className="h-11 rounded-full border border-line bg-white px-4 text-sm text-ink outline-none"
            >
              {categories.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
            {errors.category ? <span className="text-xs text-destructive">{errors.category}</span> : null}
          </label>

          <label className="grid gap-1.5 text-sm text-copy">
            Author name
            <input
              value={author}
              onChange={(event) => {
                setAuthor(event.target.value)
                clearError('author')
              }}
              className="h-11 rounded-full border border-line bg-white px-4 text-sm text-ink outline-none"
            />
            {errors.author ? <span className="text-xs text-destructive">{errors.author}</span> : null}
          </label>

          <label className="grid gap-1.5 text-sm text-copy">
            Title
            <input
              value={title}
              onChange={(event) => {
                setTitle(event.target.value)
                clearError('title')
              }}
              className="h-11 rounded-full border border-line bg-white px-4 text-sm text-ink outline-none"
            />
            {errors.title ? <span className="text-xs text-destructive">{errors.title}</span> : null}
          </label>

          <label className="grid gap-1.5 text-sm text-copy">
            Introduction
            <textarea
              value={introduction}
              onChange={(event) => {
                setIntroduction(event.target.value)
                clearError('introduction')
              }}
              rows={3}
              className="rounded-3xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none"
            />
            {errors.introduction ? <span className="text-xs text-destructive">{errors.introduction}</span> : null}
          </label>

          <label className="grid gap-1.5 text-sm text-copy">
            Content
            <textarea
              value={content}
              onChange={(event) => {
                setContent(event.target.value)
                clearError('content')
              }}
              rows={10}
              className="rounded-3xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none"
            />
            {errors.content ? <span className="text-xs text-destructive">{errors.content}</span> : null}
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-line-strong bg-white px-6 text-sm text-stone hover:bg-paper"
              onClick={() => save('draft')}
            >
              Save as draft
            </button>
            <button
              type="button"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-stone px-6 text-sm text-white hover:bg-ink"
              onClick={() => save('published')}
            >
              Save and publish
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}

function AdminArticleFormPage({ articleId }: { articleId?: number }) {
  return (
    <RequireAuth next={articleId ? `/admin/articles/${articleId}/edit` : '/admin/articles/new'} adminOnly>
      {() => <ArticleForm articleId={articleId} />}
    </RequireAuth>
  )
}

export default AdminArticleFormPage
