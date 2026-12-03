import type { CardMovie } from '../data/catalog'
import MovieCard from './MovieCard'

function MovieGrid({ movies }: { movies: CardMovie[] }) {
  return (
    <div className="border-t border-[#e8e6e2]">
      {movies.map((movie) => (
        <div key={movie.id} className="border-b border-[#e8e6e2]">
          <MovieCard movie={movie} />
        </div>
      ))}
    </div>
  )
}

export default MovieGrid
