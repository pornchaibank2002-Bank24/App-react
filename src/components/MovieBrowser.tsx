import { useState } from 'react'
import type { CardMovie } from '../data/catalog'
import MovieGrid from './MovieGrid'

function MovieBrowser({ movies }: { movies: CardMovie[] }) {
  const [genre, setGenre] = useState('ทั้งหมด')
  const genres = ['ทั้งหมด', ...new Set(movies.flatMap((movie) => movie.genres))]
  const visible = genre === 'ทั้งหมด' ? movies : movies.filter((movie) => movie.genres.includes(genre))

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="แนวหนัง">
        {genres.map((name) => {
          const active = genre === name
          return (
            <button
              key={name}
              type="button"
              aria-pressed={active}
              onClick={() => setGenre(name)}
              className={`rounded-full px-3 py-1.5 text-xs ${
                active ? 'bg-[#292722] text-white' : 'bg-white text-[#292722] ring-1 ring-[#e8e6e2]'
              }`}
            >
              {name}
            </button>
          )
        })}
      </div>

      {visible.length > 0 ? (
        <div className="mt-4">
          <MovieGrid movies={visible} />
        </div>
      ) : (
        <p className="mt-8 text-sm text-[#6f6a64]">ไม่มีเรื่องในแนว{genre} ในรายการนี้</p>
      )}
    </div>
  )
}

export default MovieBrowser
