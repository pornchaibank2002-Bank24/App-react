import { useState } from 'react'
import { Search } from 'lucide-react'
import type { CardMovie } from '../data/catalog'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import MovieGrid from './MovieGrid'

// แถบกรองรายการหนัง: เลือกแนวและพิมพ์ค้น แล้วแสดงเฉพาะเรื่องที่ตรง
// movies มาจากหน้าแรก หน้ารายเดือน หรือหน้ารายปี
function MovieBrowser({ movies }: { movies: CardMovie[] }) {
  // แนวที่เลือกกับคำค้น เก็บไว้ในคอมโพเนนต์นี้ เปลี่ยนแล้วรายการด้านล่างกรองใหม่
  const [genre, setGenre] = useState('ทั้งหมด')
  const [query, setQuery] = useState('')
  // รวมแนวจากหนังทุกเรื่อง แล้วใส่ "ทั้งหมด" ไว้ตัวแรก
  const genres = ['ทั้งหมด', ...new Set(movies.flatMap((movie) => movie.genres))]
  const keyword = query.trim().toLowerCase()
  // ผ่านทั้งแนวและคำค้นถึงจะอยู่ในรายการที่โชว์
  const visible = movies.filter((movie) => {
    const matchesGenre = genre === 'ทั้งหมด' || movie.genres.includes(genre)
    const haystack = `${movie.title} ${movie.director} ${movie.synopsis}`.toLowerCase()
    return matchesGenre && (keyword === '' || haystack.includes(keyword))
  })

  return (
    <div>
      {/* จอแคบ: เลือกแนวด้วยรายการดึงลง แล้วตามด้วยช่องค้น */}
      <div className="grid gap-3 md:hidden">
        <GenreSelect genre={genre} genres={genres} onGenre={setGenre} />
        <SearchField query={query} onQuery={setQuery} />
      </div>

      {/* จอกว้าง: แนวเป็นปุ่มเรียงแถว ช่องค้นอยู่ขวา ค่า genre กับ query ใช้ชุดเดียวกันกับจอแคบ */}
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
                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                  active ? 'bg-stone text-white' : 'bg-sand text-copy hover:bg-sand-deep'
                }`}
              >
                {name}
              </button>
            )
          })}
        </div>
        <SearchField query={query} onQuery={setQuery} className="w-64 shrink-0" />
      </div>

      {/* มีเรื่องที่ผ่านตัวกรองจึงเรนเดอร์ตารางการ์ด ไม่งั้นบอกว่าไม่พบ */}
      {visible.length > 0 ? (
        <div className="mt-8">
          <MovieGrid movies={visible} />
        </div>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-line-strong px-6 py-10 text-center text-sm text-ash">
          ไม่พบเรื่องที่ตรงกับคำค้นในรายการนี้
        </p>
      )}
    </div>
  )
}

// รายการแนวแบบดึงลง ใช้เฉพาะจอที่ปุ่มแนวเรียงแถวไม่พอ
// onGenre ส่งชื่อแนวที่เลือกกลับไปให้ MovieBrowser เก็บใน genre
function GenreSelect({
  genre,
  genres,
  onGenre,
}: {
  genre: string
  genres: string[]
  onGenre: (genre: string) => void
}) {
  return (
    <Select
      value={genre}
      onValueChange={(value) => {
        if (value) onGenre(value)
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
  )
}

// ช่องค้นหาที่ใช้ร่วมกันทั้งแถบมือถือและแถวจอใหญ่
// พิมพ์แล้ว onQuery ส่งข้อความกลับไปเก็บใน query
// วิธีใช้: <SearchField query={query} onQuery={setQuery} className="w-64" />
function SearchField({
  query,
  onQuery,
  className = '',
}: {
  query: string
  onQuery: (value: string) => void
  className?: string
}) {
  return (
    <div className={`relative ${className}`}>
      <Input
        value={query}
        placeholder="ค้นหา"
        aria-label="ค้นหาหนัง"
        onChange={(event) => onQuery(event.target.value)}
        className="h-11 rounded-full bg-white pr-10 pl-4 md:h-10"
      />
      {/* ไอคอนค้นหาวางทับมุมขวาของช่อง กดไม่ได้ เพราะช่องพิมพ์รับการคลิกเอง */}
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-mist"
      />
    </div>
  )
}

export default MovieBrowser
