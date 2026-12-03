function NotFoundPage() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
      <p className="text-xs tracking-[0.16em] text-[#8a847c]">404</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#24211f]">ไม่พบหน้านี้</h1>
      <p className="mt-3 text-sm leading-6 text-[#6f6a64]">
        หน้ารายเดือนอยู่ในเส้นทาง /2026/01 ถึง /2026/12
      </p>
      <a
        href="/"
        className="mt-6 inline-block rounded-full bg-[#292722] px-5 py-2 text-xs text-white"
      >
        กลับหน้าแรก
      </a>
    </section>
  )
}

export default NotFoundPage
