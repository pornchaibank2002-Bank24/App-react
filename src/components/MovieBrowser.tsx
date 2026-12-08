import { useState } from 'react'
import { Search } from 'lucide-react'
import type { CardMovie } from '../data/catalog'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import MovieGrid from './MovieGrid'

function MovieBrowser({ movies }: { movies: CardMovie[] }) {
  const [genre, setGenre] = useState('ทั้งหมด')
  const [query, setQuery] = useState('')
  const genres = ['ทั้งหมด', ...new Set(movies.flatMap((movie) => movie.genres))]
  const keyword = query.trim().toLowerCase()
  const visible = movies.filter((movie) => {
    const matchesGenre = genre === 'ทั้งหมด' || movie.genres.includes(genre)
    const haystack = `${movie.title} ${movie.director} ${movie.synopsis}`.toLowerCase()
    return matchesGenre && (keyword === '' || haystack.includes(keyword))
  })

  return (
    <div>
      <div className="grid gap-3 md:hidden">
        <Select
          value={genre}
          onValueChange={(value) => {
            if (value) setGenre(value)
          }}
        >
          <SelectTrigger className="h-11 w-full rounded-full bg-white px-4" aria-label="แนวหนัง">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {genres.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="relative">
          <Input
            value={query}
            placeholder="ค้นหา"
            aria-label="ค้นหาหนัง"
            onChange={(event) => setQuery(event.target.value)}
            className="h-11 rounded-full bg-white pr-10 pl-4"
          />
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#8a847c]"
          />
        </div>
      </div>

      <div className="hidden items-center justify-between gap-6 md:flex">
        <div className="flex flex-wrap gap-2" role="group" aria-label="แนวหนัง">
          {genres.map((name) => {
            const active = genre === name
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => setGenre(name)}
                className={`rounded-full px-4 py-2 text-sm ${
                  active ? 'bg-[#2a2926] text-white' : 'bg-[#f3f1ee] text-[#3a3632]'
                }`}
              >
                {name}
              </button>
            )
          })}
        </div>
        <div className="relative w-64 shrink-0">
          <Input
            value={query}
            placeholder="ค้นหา"
            aria-label="ค้นหาหนัง"
            onChange={(event) => setQuery(event.target.value)}
            className="h-10 rounded-full bg-white pr-10 pl-4"
          />
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#8a847c]"
          />
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="mt-8">
          <MovieGrid movies={visible} />
        </div>
      ) : (
        <p className="mt-8 text-sm text-[#6f6a64]">ไม่พบเรื่องที่ตรงกับคำค้นในรายการนี้</p>
      )}
    </div>
  )
}

export default MovieBrowser
