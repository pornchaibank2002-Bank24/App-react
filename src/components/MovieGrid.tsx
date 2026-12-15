import type { CardMovie } from '../data/catalog'
import MovieCard from './MovieCard'

// รับรายการที่ผ่านตัวกรองจาก MovieBrowser แล้วแจกเป็นการ์ดหนึ่งใบต่อหนึ่งเรื่อง
// จอแคบเรียงคอลัมน์เดียว ตั้งแต่จอ sm ขึ้นไปเรียงสองคอลัมน์
function MovieGrid({ movies }: { movies: CardMovie[] }) {
  return (
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
      {movies.map((movie) => (
        // movie.id ไม่ซ้ำ ใช้จับคู่การ์ดตอนรายการถูกกรองใหม่
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default MovieGrid
