// บทความท้ายหน้าแรก อ่านโดย ArticleSection
// มีสามชนิด ให้เข้ากับหน้าหนังของเว็บนี้
// - ข่าวหนัง เรื่องที่กำลังเข้าฉายในปี 2026 ลิงก์ไปหน้ารายเดือน
// - รางวัล หนังที่ได้รางวัลใหญ่ของแต่ละปี ลิงก์ไปหน้ารายปี
// - รายได้ เรื่องที่คนดูมากบนหน้านี้หรือในปีเก่า ลิงก์ไปอันดับหรือหน้ารายปี
//
// ลำดับในอาร์เรย์คือลำดับที่โชว์
// หกเรื่องแรกเป็นหน้าแรก ที่เหลือโผล่เมื่อกด View more ทีละหกเรื่อง
// รูปและชื่อเรื่องมาจาก movies.ts กับ archive.ts จะได้กดแล้วไปเจอการ์ดเรื่องนั้น

// ชื่อหมวดที่ปุ่มกรองใช้ได้ มีแค่สามค่านี้
// "ไฮไลต์" ไม่ได้อยู่ในชนิดนี้ เพราะมันไม่ใช่หมวดของบทความ เป็นปุ่มที่แปลว่าเอาทุกหมวด
export type EditorialCategory = 'ข่าวหนัง' | 'รางวัล' | 'รายได้'

// หนึ่งบทความที่ ArticleSection ส่งต่อให้ BlogCard
// ทุกก้อนในอาร์เรย์ด้านล่างต้องมีฟิลด์ครบชุดนี้
export type Editorial = {
  id: number // รหัสไม่ซ้ำ ใช้เป็น key ตอน React วาดการ์ดใหม่ จะได้ไม่สลับใบ
  image: string // ที่อยู่โปสเตอร์ ใส่ในรูปบนการ์ด
  category: EditorialCategory // ป้ายบนการ์ด และใช้เทียบกับปุ่มหมวด
  title: string // หัวข้อที่กดได้
  description: string // คำโปรยใต้หัวข้อ แสดงได้ไม่เกินสามบรรทัด
  author: string // ชื่อคอลัมน์ ท้ายการ์ด ตัวอักษรแรกที่อ่านออกไปอยู่ในวงกลม
  date: string // วันเข้าฉาย หรือปีของรางวัล โชว์ต่อจากชื่อคอลัมน์
  href: string // ปลายทางเมื่อกดรูปหรือหัวข้อ เช่น /2026/07#spider-man หรือ /year/2019#parasite
}

export const editorials: Editorial[] = [
  {
    id: 1,
    category: 'รายได้',
    image: 'https://upload.wikimedia.org/wikipedia/en/9/9a/Spider-Man_Brand_New_Day_poster.jpg',
    title: 'Spider-Man: Brand New Day ขึ้นอันดับหนึ่งของปีนี้',
    description:
      'ภาคใหม่ของปีเตอร์ ปาร์คเกอร์คือเรื่องที่คนดูมากที่สุดบนหน้าแรก รายได้ทั่วโลกถึงวันที่ 2 ธันวาคม 2026 วางมันไว้เหนือทั้งมหากาพย์และแอนิเมชัน',
    author: 'กองบรรณาธิการ',
    date: '31 กรกฎาคม 2026',
    href: '/2026/07#spider-man',
  },
  {
    id: 2,
    category: 'ข่าวหนัง',
    image: 'https://upload.wikimedia.org/wikipedia/en/9/90/The_Odyssey_%282026_film%29_poster.jpg',
    title: 'โนแลนพา The Odyssey เข้าฉายกลางเดือนกรกฎาคม',
    description:
      'คริสโตเฟอร์ โนแลนเล่าทางกลับบ้านของโอดิสเซียสในขนาดมหากาพย์ เข้าฉาย 17 กรกฎาคม 2026 คู่เดือนที่มีสไปเดอร์แมนช่วงปลายเดือน',
    author: 'โน้ตเข้าฉาย',
    date: '17 กรกฎาคม 2026',
    href: '/2026/07#the-odyssey',
  },
  {
    id: 3,
    category: 'รางวัล',
    image: 'https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png',
    title: 'Parasite ปี 2019 ได้ทั้งปาล์มทองคำและออสการ์',
    description:
      'ภาพยนตร์ของบง จุนโฮเป็นหนังเกาหลีเรื่องแรกที่ได้ภาพยนตร์ยอดเยี่ยม ทั้งตลกและเถรสถานในบ้านคนรวยกับครอบครัวที่แทรกตัวเข้าไป',
    author: 'บทวิจารณ์เทศกาล',
    date: 'ปี 2019',
    href: '/year/2019#parasite',
  },
  {
    id: 4,
    category: 'ข่าวหนัง',
    image: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Project_Hail_Mary_poster.jpg',
    title: 'Project Hail Mary เปิดโปรแกรมไซไฟเดือนมีนาคม',
    description:
      'ฟิล ลอร์ดกับคริสโตเฟอร์ มิลเลอร์พาครูที่ตื่นบนยานอวกาศขึ้นจอ เข้าฉาย 20 มีนาคม 2026 ความสนุกอยู่ที่โจทย์วิทยาศาสตร์และเพื่อนที่ไม่ใช่มนุษย์',
    author: 'โน้ตเข้าฉาย',
    date: '20 มีนาคม 2026',
    href: '/2026/03#hail-mary',
  },
  {
    id: 5,
    category: 'รายได้',
    image: 'https://upload.wikimedia.org/wikipedia/en/b/bf/The_Super_Mario_Galaxy_Movie_poster.jpeg',
    title: 'The Super Mario Galaxy Movie ติดห้าอันดับแรกของปี',
    description:
      'มาริโอ้ออกจากอาณาจักรเห็ดไปสู่ดวงดาว และเป็นหนึ่งในสิบเรื่องที่คนดูมากที่สุดของปี 2026 เข้าฉาย 3 เมษายน',
    author: 'กองบรรณาธิการ',
    date: '3 เมษายน 2026',
    href: '/2026/04#mario-galaxy',
  },
  {
    id: 6,
    category: 'รางวัล',
    image: 'https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg',
    title: 'Oppenheimer คือภาพยนตร์ยอดเยี่ยมปี 2023',
    description:
      'โนแลนเล่าโครงการระเบิดปรมาณูด้วยจังหวะของหนังระทึก ได้รางวัลใหญ่ของปีนั้น และยังเป็นเหตุผลที่คนกลับไปดูประวัติศาสตร์บนจอใหญ่',
    author: 'บทวิจารณ์เทศกาล',
    date: 'ปี 2023',
    href: '/year/2023#oppenheimer',
  },
  {
    id: 7,
    category: 'ข่าวหนัง',
    image: 'https://upload.wikimedia.org/wikipedia/en/c/c3/Disclosure_Day_poster.jpg',
    title: 'สปีลเบิร์กนัด Disclosure Day กลางเดือนมิถุนายน',
    description:
      'วันที่โลกได้รู้ว่ามนุษย์ไม่ได้อยู่ลำพัง เล่าผ่านคนธรรมดาที่ถูกดึงเข้าหาความลับ เข้าฉาย 12 มิถุนายน 2026',
    author: 'โน้ตเข้าฉาย',
    date: '12 มิถุนายน 2026',
    href: '/2026/06#disclosure-day',
  },
  {
    id: 8,
    category: 'รางวัล',
    image: 'https://upload.wikimedia.org/wikipedia/en/8/84/Moonlight_%282016_film%29.png',
    title: 'Moonlight ได้ภาพยนตร์ยอดเยี่ยมปี 2016',
    description:
      'แบร์รี เจนกินส์เล่าสามช่วงวัยของชายผิวดำในไมแอมี ดราม่าเงียบที่ได้รางวัลใหญ่ของปีนั้น และยังอยู่ในรายการหนังน่าดูของหน้าปี 2016',
    author: 'บทวิจารณ์เทศกาล',
    date: 'ปี 2016',
    href: '/year/2016#moonlight',
  },
  {
    id: 9,
    category: 'รายได้',
    image: 'https://upload.wikimedia.org/wikipedia/en/1/13/Top_Gun_Maverick_Poster.jpg',
    title: 'Top Gun: Maverick พาคนกลับโรงหนังในปี 2022',
    description:
      'ภาคต่อของเมฟเวอริกถ่ายการบินของจริง และเป็นแอ็กชันที่คนดูหนาแน่นในปีที่โรงหนังเพิ่งฟื้น เปิดได้ที่หน้ารายปี 2022',
    author: 'กองบรรณาธิการ',
    date: 'ปี 2022',
    href: '/year/2022#top-gun',
  },
  {
    id: 10,
    category: 'ข่าวหนัง',
    image: 'https://upload.wikimedia.org/wikipedia/en/3/37/Michael_%282026_film_poster%29.png',
    title: 'Michael ของฟูควาเข้าฉายปลายเดือนเมษายน',
    description:
      'อองตวน ฟูควาเล่าวัยต้นของไมเคิล แจ็กสัน ช่วงที่เสียง เวที และแรงกดดันในครอบครัวเริ่มก่อตัว เข้าฉาย 24 เมษายน 2026',
    author: 'โน้ตเข้าฉาย',
    date: '24 เมษายน 2026',
    href: '/2026/04#michael',
  },
  {
    id: 11,
    category: 'รางวัล',
    image: 'https://upload.wikimedia.org/wikipedia/en/1/1e/Everything_Everywhere_All_at_Once.jpg',
    title: 'Everything Everywhere All at Once คว้าปี 2022',
    description:
      'แม่ค้าซักรีดกับสงครามหลายจักรวาลได้ภาพยนตร์ยอดเยี่ยมจากเรื่องครอบครัวที่ซ่อนในมุกมัลติเวิร์ส',
    author: 'บทวิจารณ์เทศกาล',
    date: 'ปี 2022',
    href: '/year/2022#eeaao',
  },
  {
    id: 12,
    category: 'รายได้',
    image: 'https://upload.wikimedia.org/wikipedia/en/f/fb/Pegasus_3.jpg',
    title: 'Pegasus 3 หนังจีนที่แทรกเข้าสิบอันดับโลก',
    description:
      'ภาคแข่งรถของหาน หานทำรายได้หนาแน่นส่วนใหญ่จากนอกอเมริกา จึงอยู่ในสิบเรื่องที่คนดูมากที่สุดของปี 2026 บนหน้านี้',
    author: 'กองบรรณาธิการ',
    date: 'ปี 2026',
    href: '/#pegasus-3',
  },
  {
    id: 13,
    category: 'ข่าวหนัง',
    image: 'https://upload.wikimedia.org/wikipedia/en/0/08/Toy_Story_5_poster.jpg',
    title: 'Toy Story 5 กลับมาในเดือนมิถุนายน',
    description:
      'แอนดรูว์ สแตนตันพาวูดดี้และเพื่อนของเล่นกลับมาตอนที่เด็ก ๆ โตไปอีกขั้น เข้าฉาย 19 มิถุนายน 2026',
    author: 'โน้ตเข้าฉาย',
    date: '19 มิถุนายน 2026',
    href: '/2026/06#toy-story-5',
  },
  {
    id: 14,
    category: 'รางวัล',
    image: 'https://upload.wikimedia.org/wikipedia/en/2/2b/Anora_%282024_film%29_poster.jpg',
    title: 'Anora คือภาพยนตร์ยอดเยี่ยมปี 2024',
    description:
      'ชอน เบเกอร์เล่าเรื่องแต่งงานที่กลายเป็นการไล่ล่า ได้รางวัลใหญ่ของปีนั้นจากนักเต้นในนิวยอร์กกับลูกชายโอลิการ์ค',
    author: 'บทวิจารณ์เทศกาล',
    date: 'ปี 2024',
    href: '/year/2024#anora',
  },
  {
    id: 15,
    category: 'รายได้',
    image: 'https://upload.wikimedia.org/wikipedia/en/0/00/Spider-Man_No_Way_Home_poster.jpg',
    title: 'No Way Home ยังเป็นสไปเดอร์แมนที่คนดูล้นโรงปี 2021',
    description:
      'ภาคที่ชื่อของปีเตอร์ถูกเปิด และคนจากจักรวาลอื่นหลุดเข้ามา เป็นหนึ่งในหนังฮีโร่ที่คนดูมากที่สุดของช่วงนั้น',
    author: 'กองบรรณาธิการ',
    date: 'ปี 2021',
    href: '/year/2021#no-way-home',
  },
  {
    id: 16,
    category: 'รางวัล',
    image: 'https://upload.wikimedia.org/wikipedia/en/a/a5/Nomadland_poster.jpeg',
    title: 'Nomadland ได้ภาพยนตร์ยอดเยี่ยมปี 2020',
    description:
      'โคลอี เจ้าเล่าหญิงที่ออกเดินทางด้วยรถแวนหลังเสียทั้งงานและเมือง ดราม่าเงียบของปีที่โรงหนังแทบหยุด',
    author: 'บทวิจารณ์เทศกาล',
    date: 'ปี 2020',
    href: '/year/2020#nomadland',
  },
  {
    id: 17,
    category: 'ข่าวหนัง',
    image: 'https://upload.wikimedia.org/wikipedia/en/7/7b/Dune_Part_Three_poster.jpg',
    title: 'Dune: Part Three ปิดไตรภาคท้ายปี',
    description:
      'เดอนี วิลเนิฟปิดเรื่องเมื่อพอล อเทรดีสต้องรับผลของสงครามศักดิ์สิทธิ์ที่ตัวเองจุดไว้ เข้าฉาย 18 ธันวาคม 2026',
    author: 'โน้ตเข้าฉาย',
    date: '18 ธันวาคม 2026',
    href: '/2026/12#dune-3',
  },
  {
    id: 18,
    category: 'รายได้',
    image: 'https://upload.wikimedia.org/wikipedia/en/b/b6/Ne_Zha_2_poster.jpg',
    title: 'Ne Zha 2 แอนิเมชันที่คนดูทั่วโลกมากในปี 2025',
    description:
      'นาจาออกผจญภัยต่อในตำนานจีน และเป็นแอนิเมชันที่คนดูหนาแน่นที่สุดเรื่องหนึ่งของปีนั้น อยู่ในหน้ารายปี 2025',
    author: 'กองบรรณาธิการ',
    date: 'ปี 2025',
    href: '/year/2025#ne-zha-2',
  },
]
