import type { CardMovie } from '../data/catalog'
import MovieCard from './MovieCard'

function MovieGrid({ movies }: { movies: CardMovie[] }) {
  return (
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default MovieGrid
