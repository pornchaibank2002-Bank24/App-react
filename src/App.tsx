import Footer from './components/Footer'
import NavBar from './components/NavBar'
import { Toaster } from './components/ui/toast'
import type { Boot } from './lib/boot'
import AdminArticleFormPage from './pages/AdminArticleFormPage'
import AdminCategoriesPage from './pages/AdminCategoriesPage'
import AdminCategoryFormPage from './pages/AdminCategoryFormPage'
import AdminNotificationsPage from './pages/AdminNotificationsPage'
import AdminPage from './pages/AdminPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import MonthPage from './pages/MonthPage'
import NotFoundPage from './pages/NotFoundPage'
import PostPage from './pages/PostPage'
import ProfilePage from './pages/ProfilePage'
import RegisterPage from './pages/RegisterPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import YearPage from './pages/YearPage'
import { matchRoute } from './lib/route'

// โครงที่ใช้ร่วมกันทุกหน้า
// ถูกเรียกสองที่ด้วย url เดียวกัน เพื่อให้ได้ต้นไม้เดียวกัน
// - entry-server.tsx ส่ง url จากคำขอของเซิร์ฟเวอร์
// - entry-client.tsx ส่ง window.location.pathname
//
// boot คือข้อมูลที่เซิร์ฟเวอร์หาไว้แล้ว
// หน้าแรกได้รายการบทความ หน้าอ่านได้บทความหนึ่งเรื่อง
// เบราว์เซอร์อ่านก้อนเดียวกันจาก window.__BOOT__ จะได้ HTML ตรงกันตอนรับช่วง
//
// ไฟล์นี้ไม่ได้เก็บหนัง และไม่ได้กรองรายการ
// มันถาม route.ts ว่า url คือหน้าไหน แล้วส่งต่อให้คอมโพเนนต์หน้าที่รับผิดชอบ
//
// วิธีเพิ่มหน้าใหม่ทั้งใบ มีสามจุดที่ต้องไปคู่กัน
// 1. เพิ่มรูปแบบที่อยู่ใน matchRoute ที่ src/lib/route.ts
// 2. สร้างคอมโพเนนต์หน้าใน src/pages
// 3. เพิ่มเงื่อนไขใน <main> ด้านล่าง ให้เรนเดอร์หน้านั้นเมื่อ route.name ตรง
function App({ url = '/', boot = { kind: 'none' } }: { url?: string; boot?: Boot }) {
  // ผลลัพธ์เป็นหนึ่งในเจ็ดแบบ ดูชนิดได้ที่ type Route ใน route.ts
  // home | month | year | login | register | post | not-found
  const route = matchRoute(url)

  return (
    // min-h-svh ให้โครงสูงอย่างน้อยเท่าจอ
    // flex-col + main ที่ flex-1 ทำให้ Footer ถูกดันไปชิดล่างเมื่อเนื้อหาสั้น
    <Toaster>
      <div className="flex min-h-svh flex-col bg-white text-stone">
        {/* ส่งชนิดหน้าไปให้เมนูระบายสีปุ่มที่เปิดอยู่
            หน้ารายเดือนส่งเลขเดือน เช่น 7 เพื่อไฮไลต์ "ก.ค."
            หน้ารายปีส่งเลขปี เช่น 2024 เพื่อไฮไลต์ปุ่มปีนั้น
            หน้าอื่นไม่ส่งค่าพวกนี้ เมนูจึงไม่มีรายการย่อยที่ถูกเลือก */}
        <NavBar
          current={route.name === 'not-found' ? 'not-found' : route.name}
          activeMonth={route.name === 'month' ? route.month : undefined}
          activeYear={route.name === 'year' ? route.year : undefined}
        />
        {/* แถบเมนูถูกตรึงสูงประมาณ 4rem
            padding ด้านบนดันเนื้อหาลงมา ไม่ให้หัวข้อแรกถูกเมนูทับ
            safe-area เผื่อแถบสถานะของมือถือ */}
        <main className="flex-1 pt-[calc(4rem+env(safe-area-inset-top,0px))]">
          {/* เปิดได้ทีละหน้า เพราะ url หนึ่งที่อยู่มี route.name เดียว
              หน้าไหนไม่ตรงเงื่อนไขจะได้ null และไม่ถูกวางใน DOM */}
          {route.name === 'home' ? (
            <HomePage initialList={boot.kind === 'home' ? boot.list : undefined} />
          ) : null}
          {/* ส่งเลขเดือนต่อให้ MonthPage ไปอ่าน movies.ts เฉพาะเดือนนั้น */}
          {route.name === 'month' ? <MonthPage month={route.month} /> : null}
          {/* ส่งเลขปีต่อให้ YearPage ไปอ่าน selections.ts */}
          {route.name === 'year' ? <YearPage year={route.year} /> : null}
          {/* /login และ /register มาจากปุ่ม Log in กับ Sign up มุมขวาบน */}
          {route.name === 'login' ? <LoginPage /> : null}
          {route.name === 'register' ? <RegisterPage /> : null}
          {route.name === 'profile' ? <ProfilePage /> : null}
          {route.name === 'reset-password' ? <ResetPasswordPage /> : null}
          {route.name === 'admin' && route.section === 'articles' ? <AdminPage /> : null}
          {route.name === 'admin' && route.section === 'article-new' ? <AdminArticleFormPage /> : null}
          {route.name === 'admin' && route.section === 'article-edit' ? (
            <AdminArticleFormPage articleId={route.id} />
          ) : null}
          {route.name === 'admin' && route.section === 'categories' ? <AdminCategoriesPage /> : null}
          {route.name === 'admin' && route.section === 'category-new' ? <AdminCategoryFormPage /> : null}
          {route.name === 'admin' && route.section === 'category-edit' ? (
            <AdminCategoryFormPage categoryId={route.id} />
          ) : null}
          {route.name === 'admin' && route.section === 'profile' ? <ProfilePage area="admin" /> : null}
          {route.name === 'admin' && route.section === 'notifications' ? <AdminNotificationsPage /> : null}
          {route.name === 'admin' && route.section === 'reset-password' ? (
            <ResetPasswordPage area="admin" />
          ) : null}
          {/* /post/1 ส่งรหัสบทความ และบทความที่เซิร์ฟเวอร์หาไว้แล้ว */}
          {route.name === 'post' ? (
            <PostPage
              postId={route.postId}
              initialPost={boot.kind === 'post' && boot.postId === route.postId ? boot.post : null}
              resolved={boot.kind === 'post' && boot.postId === route.postId}
            />
          ) : null}
          {route.name === 'not-found' ? <NotFoundPage /> : null}
        </main>
        {/* ท้ายหน้าอยู่ทุกเส้นทาง รวมหน้าไม่พบ อ่านช่วงปีจาก years.ts */}
        <Footer />
      </div>
    </Toaster>
  )
}

export default App
