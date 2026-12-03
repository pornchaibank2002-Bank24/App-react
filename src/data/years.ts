export const filmYears = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]

export function yearPath(year: number) {
  return `/year/${year}`
}

export function isFilmYear(year: number) {
  return filmYears.includes(year)
}
