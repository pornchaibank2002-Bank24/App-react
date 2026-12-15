import type { CardMovie } from '../data/catalog'

// การ์ดหนังหนึ่งเรื่อง movie มาจาก MovieGrid
// คลิกที่โปสเตอร์หรือชื่อแล้วไปหน้ารายเดือนของเรื่องนั้น
// เรื่องย่อกับบรรทัดผู้กำกับยกไว้เหนือชั้นลิงก์ เพื่อให้ลากเลือกข้อความได้
function MovieCard({ movie }: { movie: CardMovie }) {
  return (
    // id ใช้ให้ลิงก์แบบ /2026/07#the-odyssey เลื่อนมาหยุดที่การ์ดนี้
    <article id={movie.id} className="group relative flex flex-col">
      <div className="overflow-hidden rounded-xl bg-sand shadow-sm ring-1 ring-black/5">
        <img
          src={movie.poster}
          alt={`โปสเตอร์เรื่อง ${movie.title}`}
          loading="lazy"
          decoding="async"
          className="aspect-[2/3] w-full object-cover motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      {/* มีอันดับโชว์อันดับ ไม่มีอันดับโชว์แนวแรกแทน */}
      <p className="mt-4 text-xs text-mist">{movie.rank ? `อันดับ ${movie.rank}` : movie.genres[0]}</p>
      <h2 className="mt-1 text-lg leading-snug font-semibold text-ink">
        {/* กล่องลิงก์โปร่งใสคลุมทั้งการ์ด ทำให้กดที่โปสเตอร์แล้วไป movie.href ได้ */}
        <a href={movie.href} className="group-hover:underline after:absolute after:inset-0 after:content-['']">
          {movie.title}
        </a>
      </h2>
      {/* z-10 ยกข้อความนี้อยู่เหนือกล่องลิงก์ จึงลากเลือกเรื่องย่อได้ */}
      <p className="relative z-10 mt-2 line-clamp-3 text-sm leading-6 text-ash">{movie.synopsis}</p>
      <p className="relative z-10 mt-4 text-xs leading-5 text-mist">
        {movie.director}
        <span className="px-1.5">·</span>
        {movie.meta}
      </p>
    </article>
  )
}

export default MovieCard
