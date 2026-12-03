import type { Movie } from './movies'
import { monthPath } from './months'

export type CardMovie = {
  id: string
  title: string
  director: string
  poster: string
  genres: string[]
  synopsis: string
  why: string
  meta: string
  place?: string
  href: string
  rank?: number
}

export function toCard(movie: Movie): CardMovie {
  return {
    id: movie.id,
    title: movie.title,
    director: movie.director,
    poster: movie.poster,
    genres: movie.genres,
    synopsis: movie.synopsis,
    why: movie.why,
    meta: movie.dateLabel,
    place: movie.countries.join(' · '),
    href: `${monthPath(movie.month)}#${movie.id}`,
  }
}
