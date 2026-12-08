import type { CardMovie } from '../data/catalog'

function MovieCard({ movie }: { movie: CardMovie }) {
  return (
    <article id={movie.id} className="flex flex-col">
      <a href={movie.href} className="block overflow-hidden rounded-xl bg-[#f3f1ee]">
        <img
          src={movie.poster}
          alt={`โปสเตอร์เรื่อง ${movie.title}`}
          className="aspect-[2/3] w-full object-cover"
        />
      </a>
      <p className="mt-4 text-xs text-[#8a847c]">
        {movie.rank ? `อันดับ ${movie.rank}` : movie.genres[0]}
      </p>
      <h2 className="mt-1 text-lg leading-snug font-semibold text-[#1c1b19]">
        <a href={movie.href}>{movie.title}</a>
      </h2>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#6f6a64]">{movie.synopsis}</p>
      <p className="mt-4 text-xs leading-5 text-[#8a847c]">
        {movie.director}
        <span className="px-1.5">·</span>
        {movie.meta}
      </p>
    </article>
  )
}

export default MovieCard
