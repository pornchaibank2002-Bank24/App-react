import { useEffect, useMemo, useState } from 'react'
import { Pencil, Plus, Search, Trash2 } from 'lucide-react'
import AdminLayout from '../components/AdminLayout'
import ConfirmDialog from '../components/ConfirmDialog'
import RequireAuth from '../components/RequireAuth'
import { toast } from '../components/ui/toast'
import { takeAdminFlash } from '../lib/adminFlash'
import { deleteCategory, filterCategories, type AdminCategory } from '../lib/adminStore'

function AdminCategories() {
  const [categories, setCategories] = useState<AdminCategory[]>([])
  const [keyword, setKeyword] = useState('')
  const [pendingDelete, setPendingDelete] = useState<AdminCategory | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setCategories(filterCategories(''))
    setReady(true)
    const flash = takeAdminFlash()
    if (flash) {
      toast.add({ type: 'success', title: flash.title, description: flash.description })
    }
  }, [])

  const visible = useMemo(() => filterCategories(keyword), [categories, keyword])

  function onDelete() {
    if (!pendingDelete) return
    const result = deleteCategory(pendingDelete.id)
    setPendingDelete(null)
    if (!result.ok) {
      toast.add({ type: 'error', title: 'Delete category', description: result.message })
      return
    }
    setCategories(filterCategories(''))
    toast.add({
      type: 'success',
      title: 'Delete category',
      description: 'ลบหมวดหมู่เรียบร้อยแล้ว',
    })
  }

  return (
    <AdminLayout current="categories">
      <div className="rounded-3xl bg-sand px-5 py-8 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs tracking-[0.16em] text-mist">ADMIN</p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-ink">Category management</h1>
          </div>
          <a
            href="/admin/categories/new"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-stone px-5 text-sm text-white hover:bg-ink"
          >
            <Plus aria-hidden="true" className="size-4" />
            Create category
          </a>
        </div>

        <label className="relative mt-6 block">
          <span className="sr-only">ค้นหาหมวดหมู่</span>
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-mist" />
          <input
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="Search"
            className="h-11 w-full rounded-full border border-line bg-white pr-4 pl-11 text-sm text-ink outline-none focus-visible:border-stone"
          />
        </label>

        <div className="mt-6 overflow-hidden rounded-3xl bg-white">
          {!ready ? (
            <p className="px-5 py-8 text-sm text-ash">กำลังโหลดหมวดหมู่...</p>
          ) : visible.length === 0 ? (
            <p className="px-5 py-8 text-sm text-ash">ไม่พบหมวดหมู่ที่ตรงกับคำค้น</p>
          ) : (
            <ul className="divide-y divide-line">
              {visible.map((category) => (
                <li key={category.id} className="flex items-center justify-between gap-3 px-5 py-4">
                  <p className="min-w-0 text-sm break-words text-ink">{category.name}</p>
                  <div className="flex gap-2">
                    <a
                      href={`/admin/categories/${category.id}/edit`}
                      aria-label={`แก้ไข ${category.name}`}
                      className="inline-flex size-10 items-center justify-center rounded-full text-stone hover:bg-sand"
                    >
                      <Pencil aria-hidden="true" className="size-4" />
                    </a>
                    <button
                      type="button"
                      aria-label={`ลบ ${category.name}`}
                      className="inline-flex size-10 items-center justify-center rounded-full text-stone hover:bg-sand"
                      onClick={() => setPendingDelete(category)}
                    >
                      <Trash2 aria-hidden="true" className="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete category"
        description="ต้องการลบหมวดหมู่นี้ใช่หรือไม่"
        confirmLabel="Delete"
        onCancel={() => setPendingDelete(null)}
        onConfirm={onDelete}
      />
    </AdminLayout>
  )
}

function AdminCategoriesPage() {
  return (
    <RequireAuth next="/admin/categories" adminOnly>
      {() => <AdminCategories />}
    </RequireAuth>
  )
}

export default AdminCategoriesPage
