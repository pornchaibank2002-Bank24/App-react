import { useEffect, useState, type FormEvent } from 'react'
import AdminLayout from '../components/AdminLayout'
import RequireAuth from '../components/RequireAuth'
import { setAdminFlash } from '../lib/adminFlash'
import { getCategory, saveCategory } from '../lib/adminStore'

function CategoryForm({ categoryId }: { categoryId?: number }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [missing, setMissing] = useState(false)
  const [ready, setReady] = useState(false)
  const isEdit = Boolean(categoryId)

  useEffect(() => {
    if (!categoryId) {
      setReady(true)
      return
    }
    const category = getCategory(categoryId)
    if (!category) {
      setMissing(true)
      setReady(true)
      return
    }
    setName(category.name)
    setReady(true)
  }, [categoryId])

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim()) {
      setError('กรุณากรอกชื่อหมวดหมู่')
      return
    }
    const result = saveCategory(name, categoryId)
    if (!result.ok) {
      setError(result.message)
      return
    }
    setAdminFlash({
      title: isEdit ? 'Edit category' : 'Create category',
      description: isEdit ? 'แก้ไขหมวดหมู่เรียบร้อยแล้ว' : 'สร้างหมวดหมู่เรียบร้อยแล้ว',
    })
    window.location.assign('/admin/categories')
  }

  if (!ready) {
    return (
      <AdminLayout current="categories">
        <p className="text-sm text-ash">กำลังโหลดฟอร์มหมวดหมู่...</p>
      </AdminLayout>
    )
  }

  if (missing) {
    return (
      <AdminLayout current="categories">
        <div className="rounded-3xl bg-sand px-5 py-8 sm:px-8">
          <h1 className="font-serif text-3xl font-semibold text-ink">ไม่พบหมวดหมู่</h1>
          <a
            href="/admin/categories"
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-stone px-5 text-sm text-white"
          >
            กลับไป Category management
          </a>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout current="categories">
      <div className="rounded-3xl bg-sand px-5 py-8 sm:px-8">
        <p className="text-xs tracking-[0.16em] text-mist">ADMIN</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-ink">
          {isEdit ? 'Edit category' : 'Create category'}
        </h1>
        <form className="mt-8 grid max-w-xl gap-4" onSubmit={onSubmit} noValidate>
          <label className="grid gap-1.5 text-sm text-copy">
            Category name
            <input
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                setError('')
              }}
              className="h-11 rounded-full border border-line bg-white px-4 text-sm text-ink outline-none"
            />
            {error ? <span className="text-xs text-destructive">{error}</span> : null}
          </label>
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-stone px-6 text-sm text-white hover:bg-ink sm:w-40"
          >
            Save
          </button>
        </form>
      </div>
    </AdminLayout>
  )
}

function AdminCategoryFormPage({ categoryId }: { categoryId?: number }) {
  return (
    <RequireAuth next={categoryId ? `/admin/categories/${categoryId}/edit` : '/admin/categories/new'} adminOnly>
      {() => <CategoryForm categoryId={categoryId} />}
    </RequireAuth>
  )
}

export default AdminCategoryFormPage
