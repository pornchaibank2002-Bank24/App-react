import type { CardMovie } from '../data/catalog'

function MovieCard({ movie }: { movie: CardMovie }) {
  return (
    <article id={movie.id} className="grid grid-cols-[6.25rem_minmax(0,1fr)] gap-3 py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6 sm:py-6">
      <a href={movie.href} className="block overflow-hidden rounded-xl bg-[#e7e2db]">
        <img
          src={movie.poster}
          alt={`โปสเตอร์เรื่อง ${movie.title}`}
          className="aspect-[2/3] w-full object-cover"
        />
      </a>

      <div className="min-w-0">
        <p className="text-xs leading-5 break-words text-[#8a847c]">
          {movie.rank ? `อันดับ ${movie.rank} · ` : ''}
          {movie.director}
          <span className="px-1.5">·</span>
          {movie.meta}
        </p>
        <h2 className="mt-1 font-serif text-xl leading-tight font-semibold break-words text-[#292722] sm:text-2xl">{movie.title}</h2>
        {movie.place ? <p className="mt-1 text-xs text-[#8a847c]">{movie.place}</p> : null}

        <div className="mt-2 flex flex-wrap gap-1.5">
          {movie.genres.map((genre) => (
            <span
              key={genre}
              className="rounded-full bg-[#efece7] px-2.5 py-0.5 text-[11px] text-[#5c574f]"
            >
              {genre}
            </span>
          ))}
        </div>

        <p className="mt-3 text-sm leading-6 text-[#3a3632]">{movie.synopsis}</p>
        <p className="mt-3 text-sm leading-6 text-[#5c674f]">{movie.why}</p>
      </div>
    </article>
  )
}

export default MovieCard
