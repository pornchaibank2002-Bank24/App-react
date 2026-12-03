import { archiveByYear } from './archive'
import { toCard, type CardMovie } from './catalog'
import { movies } from './movies'

const worthWatching2026 = [
  'the-odyssey',
  'hail-mary',
  'disclosure-day',
  'fatherland',
  'bitter-christmas',
  'coward',
  'dune-3',
  'spider-man',
]

const mostWatchedOrder = [
  'spider-man',
  'the-odyssey',
  'toy-story-5',
  'michael',
  'mario-galaxy',
  'prada-2',
  'hail-mary',
  'pegasus-3',
  'minions-monsters',
  'obsession',
]

const extraHits: Record<string, CardMovie> = {
  'pegasus-3': {
    id: 'pegasus-3',
    title: 'Pegasus 3',
    director: 'Han Han',
    poster: 'https://upload.wikimedia.org/wikipedia/en/f/fb/Pegasus_3.jpg',
    genres: ['ตลก', 'แอ็กชัน'],
    synopsis: 'ภาคสามของหนังแข่งรถจีนเรื่องนักขับที่กลับมาชิงชัยอีกครั้ง และเป็นหนึ่งในหนังที่คนดูหนาแน่นที่สุดของปี',
    why: 'รายได้เกือบทั้งหมดมาจากนอกอเมริกา จึงเป็นตัวแทนหนังเอเชียที่คนดูมากจริงในปีนี้',
    meta: 'อันดับรายได้ทั่วโลกปี 2026',
    place: 'จีน',
    href: '/#pegasus-3',
  },
  obsession: {
    id: 'obsession',
    title: 'Obsession',
    director: 'Curry Barker',
    poster: 'https://upload.wikimedia.org/wikipedia/en/0/05/Obsession_theatrical_poster.jpeg',
    genres: ['สยองขวัญ'],
    synopsis: 'ชายคนหนึ่งขอพรให้คนที่เขาชอบรักเขาเหนือใคร แล้วความรักนั้นกลายเป็นสิ่งที่เลิกไม่ได้และเลิกรักไม่ได้',
    why: 'หนังสยองทุนน้อยที่คนดูหลั่งเข้าโรงจนแซงหนังใหญ่หลายเรื่อง',
    meta: 'อันดับรายได้ทั่วโลกปี 2026',
    place: 'สหรัฐอเมริกา',
    href: '/#obsession',
  },
}

export function topWatched2026(): CardMovie[] {
  const byId = new Map(movies.map((movie) => [movie.id, movie]))

  return mostWatchedOrder.map((id, index) => {
    const rank = index + 1
    const extra = extraHits[id]
    if (extra) return { ...extra, rank }
    const movie = byId.get(id)
    if (!movie) throw new Error(`missing movie ${id}`)
    return { ...toCard(movie), rank }
  })
}

export function picksForYear(year: number): CardMovie[] {
  if (year !== 2026) return archiveByYear[year] ?? []

  const byId = new Map(movies.map((movie) => [movie.id, movie]))
  return worthWatching2026.flatMap((id) => {
    const movie = byId.get(id)
    return movie ? [toCard(movie)] : []
  })
}
