type BlogCardProps = {
  image: string
  category: string
  title: string
  description: string
  author: string
  date: string
  href?: string
}

function BlogCard({ image, category, title, description, author, date, href = '#' }: BlogCardProps) {
  const initial = author.trim().charAt(0)

  return (
    <div className="flex flex-col gap-4">
      <a href={href} className="relative block h-[212px] overflow-hidden sm:h-[360px]">
        <img className="h-full w-full rounded-md object-cover" src={image} alt={title} />
      </a>
      <div className="flex flex-col">
        <div className="flex">
          <span className="mb-2 rounded-full bg-[#e4efe0] px-3 py-1 text-sm font-semibold text-[#3f6b45]">
            {category}
          </span>
        </div>
        <a href={href}>
          <h2 className="mb-2 line-clamp-2 text-start text-xl font-bold text-[#1c1b19] hover:underline">
            {title}
          </h2>
        </a>
        <p className="mb-4 flex-grow line-clamp-3 text-sm leading-6 text-[#6f6a64]">{description}</p>
        <div className="flex items-center text-sm text-[#3a3632]">
          <span
            aria-hidden="true"
            className="mr-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#292722] text-xs font-semibold text-white"
          >
            {initial}
          </span>
          <span>{author}</span>
          <span className="mx-2 text-[#d5d0c8]">|</span>
          <span>{date}</span>
        </div>
      </div>
    </div>
  )
}

export default BlogCard
