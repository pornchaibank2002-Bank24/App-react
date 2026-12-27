import { useEffect, useMemo, useState } from 'react'
import { Pencil, Plus, Search, Trash2 } from 'lucide-react'
import AdminLayout from '../components/AdminLayout'
import ConfirmDialog from '../components/ConfirmDialog'
import RequireAuth from '../components/RequireAuth'
import { toast } from '../components/ui/toast'
import { takeAdminFlash } from '../lib/adminFlash'
import {
  deleteArticle,
  filterArticles,
  readCategories,
  type AdminArticle,
  type AdminCategory,
} from '../lib/adminStore'

function statusLabel(status: AdminArticle['status']) {
  return status === 'draft' ? 'Draft' : 'Published'
}

function AdminArticles() {
  const [articles, setArticles] = useState<AdminArticle[]>([])
  const [categories, setCategories] = useState<AdminCategory[]>([])
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState('all')
  const [category, setCategory] = useState('all')
  const [pendingDelete, setPendingDelete] = useState<AdminArticle | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setArticles(filterArticles({ keyword: '', status: 'all', category: 'all' }))
    setCategories(readCategories())
    setReady(true)
    const flash = takeAdminFlash()
    if (flash) {
      toast.add({ type: 'success', title: flash.title, description: flash.description })
    }
  }, [])

  const visible = useMemo(
    () => filterArticles({ keyword, status, category }),
    [articles, keyword, status, category],
  )

  function refresh() {
    setArticles(filterArticles({ keyword: '', status: 'all', category: 'all' }))
  }

  function onDelete() {
    if (!pendingDelete) return
    deleteArticle(pendingDelete.id)
    setPendingDelete(null)
    refresh()
    toast.add({
      type: 'success',
      title: 'Delete article',
      description: 'ลบบทความเรียบร้อยแล้ว',
    })
  }

  return (
    <AdminLayout current="articles">
      <div className="rounded-3xl bg-sand px-5 py-8 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs tracking-[0.16em] text-mist">ADMIN</p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-ink">Article management</h1>
          </div>
          <a
            href="/admin/articles/new"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-stone px-5 text-sm text-white hover:bg-ink"
          >
            <Plus aria-hidden="true" className="size-4" />
            Create article
          </a>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-[minmax(0,1fr)_10rem_10rem]">
          <label className="relative block">
            <span className="sr-only">ค้นหาบทความ</span>
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-mist" />
            <input
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="Search"
              className="h-11 w-full rounded-full border border-line bg-white pr-4 pl-11 text-sm text-ink outline-none focus-visible:border-stone"
            />
          </label>
          <label className="grid gap-1 text-xs text-ash">
            Status
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="h-11 rounded-full border border-line bg-white px-4 text-sm text-ink outline-none"
            >
              <option value="all">All</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </label>
          <label className="grid gap-1 text-xs text-ash">
            Category
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="h-11 rounded-full border border-line bg-white px-4 text-sm text-ink outline-none"
            >
              <option value="all">All</option>
              {categories.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl bg-white">
          {!ready ? (
            <p className="px-5 py-8 text-sm text-ash">กำลังโหลดรายการบทความ...</p>
          ) : visible.length === 0 ? (
            <p className="px-5 py-8 text-sm text-ash">ไม่พบบทความที่ตรงกับคำค้นหรือตัวกรอง</p>
          ) : (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[40rem] text-left text-sm">
                  <thead className="border-b border-line text-xs tracking-wide text-mist">
                    <tr>
                      <th className="px-5 py-4 font-medium">Article title</th>
                      <th className="px-5 py-4 font-medium">Category</th>
                      <th className="px-5 py-4 font-medium">Status</th>
                      <th className="px-5 py-4 font-medium"> </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {visible.map((article) => (
                      <tr key={article.id}>
                        <td className="px-5 py-4 text-ink">{article.title}</td>
                        <td className="px-5 py-4 text-ash">{article.category}</td>
                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs ${
                              article.status === 'published' ? 'bg-moss text-white' : 'bg-sand text-stone'
                            }`}
                          >
                            {statusLabel(article.status)}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-2">
                            <a
                              href={`/admin/articles/${article.id}/edit`}
                              aria-label={`แก้ไข ${article.title}`}
                              className="inline-flex size-10 items-center justify-center rounded-full text-stone hover:bg-sand"
                            >
                              <Pencil aria-hidden="true" className="size-4" />
                            </a>
                            <button
                              type="button"
                              aria-label={`ลบ ${article.title}`}
                              className="inline-flex size-10 items-center justify-center rounded-full text-stone hover:bg-sand"
                              onClick={() => setPendingDelete(article)}
                            >
                              <Trash2 aria-hidden="true" className="size-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="divide-y divide-line md:hidden">
                {visible.map((article) => (
                  <li key={article.id} className="grid gap-3 px-4 py-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium break-words text-ink">{article.title}</p>
                      <p className="mt-1 text-xs text-ash">{article.category}</p>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          article.status === 'published' ? 'bg-moss text-white' : 'bg-sand text-stone'
                        }`}
                      >
                        {statusLabel(article.status)}
                      </span>
                      <div className="flex gap-2">
                        <a
                          href={`/admin/articles/${article.id}/edit`}
                          className="inline-flex min-h-10 items-center rounded-full border border-line-strong px-3 text-xs text-stone"
                        >
                          Edit
                        </a>
                        <button
                          type="button"
                          className="inline-flex min-h-10 items-center rounded-full border border-line-strong px-3 text-xs text-stone"
                          onClick={() => setPendingDelete(article)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete article"
        description="ต้องการลบบทความนี้ใช่หรือไม่"
        confirmLabel="Delete"
        onCancel={() => setPendingDelete(null)}
        onConfirm={onDelete}
      />
    </AdminLayout>
  )
}

function AdminPage() {
  return (
    <RequireAuth next="/admin" adminOnly>
      {() => <AdminArticles />}
    </RequireAuth>
  )
}

export default AdminPage
