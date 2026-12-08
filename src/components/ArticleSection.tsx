import blogPosts from '../data/blogPosts.js'
import BlogCard from './BlogCard'

function ArticleSection() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-16">
      <p className="text-xs tracking-[0.16em] text-[#8a847c]">ARTICLES</p>
      <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold text-[#1c1b19]">บทความจากกองบรรณาธิการ</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6f6a64]">
        เรื่องที่กำลังเข้าฉายในปี 2026 กดที่การ์ดเพื่อไปยังหน้ารายเดือนของเรื่องนั้น
      </p>
      <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-2">
        {blogPosts.map((article) => (
          <BlogCard
            key={article.id}
            image={article.image}
            category={article.category}
            title={article.title}
            description={article.description}
            author={article.author}
            date={article.date}
            href={article.href}
          />
        ))}
      </div>
    </section>
  )
}

export default ArticleSection
