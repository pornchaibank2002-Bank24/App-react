export type MonthInfo = {
  id: number
  slug: string
  name: string
  short: string
}

export const months: MonthInfo[] = [
  { id: 1, slug: '01', name: 'มกราคม', short: 'ม.ค.' },
  { id: 2, slug: '02', name: 'กุมภาพันธ์', short: 'ก.พ.' },
  { id: 3, slug: '03', name: 'มีนาคม', short: 'มี.ค.' },
  { id: 4, slug: '04', name: 'เมษายน', short: 'เม.ย.' },
  { id: 5, slug: '05', name: 'พฤษภาคม', short: 'พ.ค.' },
  { id: 6, slug: '06', name: 'มิถุนายน', short: 'มิ.ย.' },
  { id: 7, slug: '07', name: 'กรกฎาคม', short: 'ก.ค.' },
  { id: 8, slug: '08', name: 'สิงหาคม', short: 'ส.ค.' },
  { id: 9, slug: '09', name: 'กันยายน', short: 'ก.ย.' },
  { id: 10, slug: '10', name: 'ตุลาคม', short: 'ต.ค.' },
  { id: 11, slug: '11', name: 'พฤศจิกายน', short: 'พ.ย.' },
  { id: 12, slug: '12', name: 'ธันวาคม', short: 'ธ.ค.' },
]

export function monthById(id: number) {
  return months.find((month) => month.id === id)
}

export function monthPath(id: number) {
  const month = monthById(id)
  return month ? `/2026/${month.slug}` : '/'
}
