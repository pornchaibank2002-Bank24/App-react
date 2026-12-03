function NotFoundPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-16">
      <p className="text-xs tracking-[0.16em] text-[#8a847c]">404</p>
      <h1 className="mt-2 font-serif text-3xl leading-tight font-semibold text-[#24211f] sm:text-4xl">ไม่พบหน้านี้</h1>
      <p className="mt-3 text-sm leading-6 text-[#6f6a64]">
        หน้ารายเดือนอยู่ในเส้นทาง /2026/01 ถึง /2026/12
      </p>
      <a
        href="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#292722] px-5 text-xs text-white"
      >
        กลับหน้าแรก
      </a>
    </section>
  )
}

export default NotFoundPage
