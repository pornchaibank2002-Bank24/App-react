import type { CardMovie } from './catalog'
import { yearPath } from './years'

// ไฟล์นี้เก็บหนังน่าดูของปีเก่า 2016–2025 ในรูปการ์ดที่พร้อมโชว์แล้ว
// ไม่ได้เก็บแบบ movies.ts เพราะปีเหล่านี้ไม่มีหน้ารายเดือนให้ลิงก์ไป
// การ์ดจึงชี้กลับมาที่หน้ารายปีของตัวเอง เช่น /year/2016#zootopia
//
// YearPage ไม่ได้อ่านไฟล์นี้ตรง ๆ
// มันเรียก picksForYear ใน selections.ts แล้วฟังก์ชันนั้นค่อยมาหยิบ archiveByYear[ปี]
// ปี 2026 ไม่มีในไฟล์นี้ เพราะเรื่องปีนั้นถูกเลือกด้วยรหัสจาก movies.ts
//
// แต่ละบรรทัด film(...) คือหนึ่งเรื่อง ลำดับค่าที่ส่งเข้าคือ
// ปี, รหัสเรื่อง, ชื่อเรื่อง, ผู้กำกับ, แนว, ที่อยู่รูป, เรื่องย่อ, เหตุผลที่เลือก
function film(
  year: number, // ปีของหน้ารายปี ไปอยู่บรรทัดล่างของการ์ด
  id: string, // รหัสเรื่อง ใช้กระโดดมาที่การ์ด เช่น #zootopia
  title: string,
  director: string,
  genres: string[],
  poster: string,
  synopsis: string,
  why: string,
): CardMovie {
  return {
    id,
    title,
    director,
    genres,
    poster,
    synopsis,
    why,
    meta: String(year), // การ์ดปีเก่าโชว์เลขปีแทนวันเข้าฉาย
    href: `${yearPath(year)}#${id}`, // เช่น /year/2016#zootopia
  }
}

// กุญแจคือเลขปี ค่าคือรายการการ์ดของปีนั้น เรียงตามลำดับที่อยากให้โชว์
// เปิด /year/2016 แล้วหน้าเว็บอ่าน archiveByYear[2016]
// เพิ่มเรื่องในปีย้อนหลังให้ใส่ film(...) ต่อในอาร์เรย์ของปีนั้น
export const archiveByYear: Record<number, CardMovie[]> = {
  2016: [
    film(2016, 'zootopia', 'Zootopia', 'Byron Howard, Rich Moore', ['แอนิเมชัน'], 'https://upload.wikimedia.org/wikipedia/en/9/96/Zootopia_%28movie_poster%29.jpg', 'กระต่ายตำรวจหน้าใหม่ต้องจับคู่กับจิ้งจอกในเมืองที่สัตว์อยู่ร่วมกัน แต่ความกลัวระหว่างชนิดยังไม่หายไป', 'แอนิเมชันที่ทั้งเด็กและผู้ใหญ่ดูได้ และบทเรื่องอคติยังคมอยู่'),
    film(2016, 'arrival', 'Arrival', 'Denis Villeneuve', ['ไซไฟ'], 'https://upload.wikimedia.org/wikipedia/en/d/df/Arrival%2C_Movie_Poster.jpg', 'นักภาษาศาสตร์ถูกเรียกไปถอดรหัสภาษาของยานที่จอดอยู่รอบโลก ก่อนที่ประเทศต่าง ๆ จะตีความการมาเยือนนั้นคนละแบบ', 'ไซไฟที่สนุกเพราะคำถามเรื่องภาษา ไม่ใช่ฉากยิงยาน'),
    film(2016, 'la-la-land', 'La La Land', 'Damien Chazelle', ['โรแมนติก'], 'https://upload.wikimedia.org/wikipedia/en/a/ab/La_La_Land_%28film%29.png', 'นักดนตรีแจ๊สกับนักแสดงสาวในลอสแอนเจลิสรักกัน ขณะที่ความฝันของแต่ละคนดึงไปคนละทาง', 'หนังเพลงที่ทั้งหวานและยอมรับว่าความรักไม่เสมอไปกับความสำเร็จ'),
    film(2016, 'rogue-one', 'Rogue One', 'Gareth Edwards', ['ไซไฟ'], 'https://upload.wikimedia.org/wikipedia/en/d/d4/Rogue_One%2C_A_Star_Wars_Story_poster.png', 'กลุ่มกบฏเสี่ยงภารกิจขโมยแบบแปลนดาวมรณะ ก่อนเรื่องราวใน A New Hope จะเริ่ม', 'สตาร์วอร์สที่โทนสงครามชัด และไม่ต้องเป็นแฟนทุกภาคก็ตามภารกิจนี้ได้'),
    film(2016, 'moonlight', 'Moonlight', 'Barry Jenkins', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/8/84/Moonlight_%282016_film%29.png', 'เล่าสามช่วงวัยของชายผิวดำในไมแอมี ตั้งแต่เด็กที่ถูกกลั่นแกล้งจนถึงวันที่เขากลับไปเจอคนจากอดีต', 'ดราม่าเงียบและละเอียด ได้รางวัลภาพยนตร์ยอดเยี่ยมปีนั้น'),
    film(2016, 'your-name', 'Your Name', 'Makoto Shinkai', ['แอนิเมชัน', 'โรแมนติก'], 'https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.png', 'เด็กชายในโตเกียวกับเด็กหญิงในชนบทสลับร่างกันโดยไม่รู้จักกัน และค่อย ๆ พยายามตามหากันข้ามเวลา', 'อนิเมะญี่ปุ่นที่ทั้งโรแมนติกและมีภัยพิบัติเป็นเดิมพัน'),
    film(2016, 'deadpool', 'Deadpool', 'Tim Miller', ['แอ็กชัน', 'ตลก'], 'https://upload.wikimedia.org/wikipedia/en/2/23/Deadpool_%282016_poster%29.png', 'ทหารรับจ้างที่รอดจากการทดลองออกตามหาคนที่ทำลายชีวิตเขา ด้วยมุกที่รู้ตัวว่ากำลังอยู่ในหนังซูเปอร์ฮีโร่', 'แอ็กชันตลกที่เปิดทางให้หนังฮีโร่เรตเข้มขึ้นได้'),
    film(2016, 'civil-war', 'Captain America: Civil War', 'Anthony Russo, Joe Russo', ['แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/5/53/Captain_America_Civil_War_poster.jpg', 'อเวนเจอร์สแตกเป็นสองฝ่ายเมื่อรัฐอยากควบคุมฮีโร่ และเพื่อนเก่าต้องลงต่อยกันเอง', 'จุดที่จักรวาลมาร์เวลเริ่มมีผลจากการสู้ของภาคก่อน ๆ จริงจังขึ้น'),
  ],
  2017: [
    film(2017, 'get-out', 'Get Out', 'Jordan Peele', ['สยองขวัญ'], 'https://upload.wikimedia.org/wikipedia/en/a/a3/Get_Out_poster.png', 'ชายผิวดำไปเยี่ยมครอบครัวแฟนสาวผิวขาวในชนบท แล้วความเอื้ออาทรของบ้านนั้นเริ่มไม่ชอบมาพากล', 'หนังสยองเรื่องแรกของจอร์แดน พีล ที่ใช้ความกลัวพูดเรื่องเชื้อชาติ'),
    film(2017, 'coco', 'Coco', 'Lee Unkrich', ['แอนิเมชัน'], 'https://upload.wikimedia.org/wikipedia/en/9/98/Coco_%282017_film%29_poster.jpg', 'เด็กที่อยากเป็นนักดนตรีหลุดเข้าไปในดินแดนของคนตายช่วงวันแห่งผู้ล่วงลับ และต้องหาทางกลับก่อนรุ่งสาง', 'แอนิเมชันครอบครัวที่พูดเรื่องความทรงจำกับญาติที่จากไปโดยไม่หดหู่จนดูไม่ได้'),
    film(2017, 'blade-runner-2049', 'Blade Runner 2049', 'Denis Villeneuve', ['ไซไฟ'], 'https://upload.wikimedia.org/wikipedia/en/9/9b/Blade_Runner_2049_poster.png', 'เจ้าหน้าที่ตามล่าเรพลิกันต์ค้นพบความลับที่อาจเปลี่ยนเส้นแบ่งระหว่างคนกับเครื่อง และต้องตามหาเด็คการ์ด', 'ไซไฟภาพใหญ่ที่ให้เวลาผู้ชมมองเมืองและคิดตาม มากกว่าเร่งฉากไล่'),
    film(2017, 'shape-of-water', 'The Shape of Water', 'Guillermo del Toro', ['ดราม่า', 'โรแมนติก'], 'https://upload.wikimedia.org/wikipedia/en/3/37/The_Shape_of_Water_%28film%29.png', 'หญิงทำความสะอาดที่พูดไม่ได้ผูกพันกับสิ่งมีชีวิตในห้องทดลองยุคสงครามเย็น และพยายามพามันหนี', 'เทพนิยายผู้ใหญ่ของเดล โตโร ได้ภาพยนตร์ยอดเยี่ยมปีนั้น'),
    film(2017, 'ragnarok', 'Thor: Ragnarok', 'Taika Waititi', ['แอ็กชัน', 'ตลก'], 'https://upload.wikimedia.org/wikipedia/en/7/7d/Thor_Ragnarok_poster.jpg', 'ธอร์เสียค้อนและบ้านเกิด ต้องชกในสังเวียนต่างดาวก่อนจะกลับไปหยุดพี่สาวที่กำลังเผาแอสการ์ด', 'ภาคธอร์ที่เบาและตลกที่สุด แต่ยังมีการจากลาที่ชัด'),
    film(2017, 'call-me', 'Call Me by Your Name', 'Luca Guadagnino', ['โรแมนติก'], 'https://upload.wikimedia.org/wikipedia/en/c/c9/CallMeByYourName2017.png', 'ฤดูร้อนในอิตาลี ลูกชายอาจารย์กับนักวิจัยฝึกงานค่อย ๆ เข้าหากันในเวลาที่มีอยู่ไม่กี่สัปดาห์', 'หนังรักที่จำอากาศร้อน ลูกพีช และความรู้สึกครั้งแรกได้แม่น'),
    film(2017, 'wonder-woman', 'Wonder Woman', 'Patty Jenkins', ['แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/b/b0/Wonder_Woman_%282017_film%29_poster.jpg', 'ไดอาน่าออกจากเกาะของแอมะซอนเข้าสู่สงครามโลกครั้งที่หนึ่ง เพราะเชื่อว่าการหยุดเทพสงครามจะจบความรุนแรง', 'ซูเปอร์ฮีโร่ที่จำตัวละครได้จากสงครามจริง ไม่ใช่แค่ศึกตึกถล่ม'),
  ],
  2018: [
    film(2018, 'spider-verse', 'Spider-Man: Into the Spider-Verse', 'Bob Persichetti, Peter Ramsey, Rodney Rothman', ['แอนิเมชัน', 'แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png', 'ไมลส์ โมราเลสได้พลังหลังถูกแมงมุมกัด และต้องเรียนรู้จากสไปเดอร์แมนหลายโลกที่หลุดมารวมกัน', 'แอนิเมชันที่เปลี่ยนวิธีเล่าหนังซูเปอร์ฮีโร่ ทั้งภาพและจังหวะ'),
    film(2018, 'roma-2018', 'Roma', 'Alfonso Cuarón', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/8/85/Roma_theatrical_poster.png', 'ชีวิตแม่บ้านในครอบครัวชนชั้นกลางของเม็กซิโกซิตีปี 1970 ระหว่างบ้านที่กำลังร้าวกับเหตุการณ์นอกบ้าน', 'หนังขาวดำที่ดูช้า แต่รายละเอียดของงานบ้านและความเงียบหนักมาก'),
    film(2018, 'black-panther', 'Black Panther', 'Ryan Coogler', ['แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/d/d6/Black_Panther_%28film%29_poster.jpg', 'กษัตริย์วาคานดาเพิ่งขึ้นครองราชย์ก็ต้องรับมือกับคู่ปรับที่โตมานอกประเทศและอยากเปิดอาวุธของวาคานดาสู่โลก', 'มาร์เวลเรื่องที่สร้างประเทศ วัฒนธรรม และตัวร้ายให้จำได้เท่าพระเอก'),
    film(2018, 'star-is-born', 'A Star Is Born', 'Bradley Cooper', ['ดราม่า', 'โรแมนติก'], 'https://upload.wikimedia.org/wikipedia/en/3/39/A_Star_is_Born.png', 'นักร้องร็อกที่กำลังโรยราวรักกับนักร้องหน้าใหม่ ขณะที่ชื่อเสียงของทั้งคู่สลับทางกัน', 'หนังเพลงที่เจ็บเพราะความสำเร็จของคนหนึ่งไม่ช่วยอีกคนให้หยุดพัง'),
    film(2018, 'fallout', 'Mission: Impossible – Fallout', 'Christopher McQuarrie', ['แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/f/ff/MI_%E2%80%93_Fallout.jpg', 'อีธาน ฮันต์ต้องแก้ภารกิจที่พลาด และถูกสงสัยว่าตัวเองอาจเป็นคนทรยศ', 'แอ็กชันที่ถ่ายของจริงเป็นจุดขาย ทั้งเครื่องบิน รถ และหน้าผา'),
    film(2018, 'shoplifters', 'Shoplifters', 'Hirokazu Kore-eda', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/c/c9/Shoplifters_%28film%29.jpg', 'ครอบครัวที่ขโมยของมาเลี้ยงกันรับเด็กหญิงที่ถูกทิ้ง และคำว่าครอบครัวเริ่มไม่ตรงกับทะเบียนบ้าน', 'โคเรเอดะถามว่าคนที่เลือกอยู่ด้วยกันนับเป็นครอบครัวได้ไหม'),
    film(2018, 'quiet-place', 'A Quiet Place', 'John Krasinski', ['สยองขวัญ'], 'https://upload.wikimedia.org/wikipedia/en/a/a0/A_Quiet_Place_film_poster.png', 'ครอบครัวอยู่ในโลกที่สัตว์ล่าด้วยเสียง ทุกก้าวในบ้านจึงต้องเงียบ', 'หนังสยองที่ใช้ความเงียบเป็นกลไกทั้งเรื่อง ไม่ต้องมีปีศาจพูด'),
    film(2018, 'infinity-war', 'Avengers: Infinity War', 'Anthony Russo, Joe Russo', ['แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/4/4d/Avengers_Infinity_War_poster.jpg', 'ธานอสออกเก็บหินทั้งหก และฮีโร่จากหลายเรื่องต้องมาชนกันโดยไม่มีแผนเดียวกัน', 'ภาคที่จักรวาลมาร์เวลยอมให้ตัวร้ายชนะ และผลนั้นตามไปถึงภาคถัดไป'),
  ],
  2019: [
    film(2019, 'parasite', 'Parasite', 'Bong Joon-ho', ['ดราม่า', 'อาชญากรรม'], 'https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png', 'ครอบครัวยากจนค่อย ๆ แทรกตัวเข้าไปทำงานในบ้านคนรวย แล้วความลับใต้บ้านก็เปิดออก', 'หนังเกาหลีที่ได้ปาล์มทองคำและออสการ์ ทั้งตลกและเถรสถานในเรื่องเดียวกัน'),
    film(2019, '1917', '1917', 'Sam Mendes', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/f/fe/1917_%282019%29_Film_Poster.jpeg', 'ทหารสองนายได้เวลาไม่กี่ชั่วโมงในการข้ามแนวรบไปยับยั้งการบุกที่จะเดินเข้ากับดัก', 'หนังสงครามที่ทำให้ผู้ชมวิ่งไปกับตัวละครโดยแทบไม่ตัดกล้อง'),
    film(2019, 'knives-out', 'Knives Out', 'Rian Johnson', ['อาชญากรรม'], 'https://upload.wikimedia.org/wikipedia/en/1/1f/Knives_Out_poster.jpeg', 'นักเขียนนิยายสืบสวนตายในบ้าน และนักสืบชื่อดังต้องแยกคำให้การของทายาทที่ทุกคนมีเหตุจะลงมือ', 'หนังสืบสวนที่เล่นกับสูตรเก่าได้อย่างสนุก และตัวละครจำง่าย'),
    film(2019, 'portrait', 'Portrait of a Lady on Fire', 'Céline Sciamma', ['โรแมนติก'], 'https://upload.wikimedia.org/wikipedia/en/c/cb/Portrait_of_a_Lady_on_Fire.jpg', 'จิตรกรหญิงถูกจ้างให้วาดภาพเจ้าสาวโดยที่นางแบบไม่รู้ตัว แล้วทั้งคู่เริ่มมองกันจริง ๆ', 'หนังรักฝรั่งเศสที่ทั้งเงียบและร้อน ภาพกับสายตาคือบทสนทนา'),
    film(2019, 'joker-2019', 'Joker', 'Todd Phillips', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg', 'ตัวตลกตกงานในก็อธัมค่อย ๆ แตกสลาย เมื่อเมืองและตัวเขาเองไม่เหลือที่ยืน', 'หนังตัวร้ายที่ทำเป็นดราม่าคนป่วยมากกว่าการ์ตูนซูเปอร์ฮีโร่'),
    film(2019, 'irishman', 'The Irishman', 'Martin Scorsese', ['อาชญากรรม'], 'https://upload.wikimedia.org/wikipedia/en/8/80/The_Irishman_poster.jpg', 'คนขับรถของมาเฟียเล่าย้อนถึงมิตรภาพกับจิมมี ฮอฟฟา และงานที่เขาทำจนเพื่อนหายไป', 'สกอร์เซซีให้แก๊งสเตอร์แก่ตัวลง และดูว่าความภักดีเหลืออะไรตอนจบ'),
    film(2019, 'little-women', 'Little Women', 'Greta Gerwig', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/9/9d/Little_Women_%282019_film%29.jpeg', 'สี่พี่น้องมาร์ชในช่วงสงครามกลางเมืองอเมริกา เลือกทางของตัวเองระหว่างงาน ศิลปะ และความรัก', 'เกอร์วิกตัดสลับเวลาจนนิยายเก่าอ่านใหม่ได้โดยไม่เชย'),
    film(2019, 'endgame', 'Avengers: Endgame', 'Anthony Russo, Joe Russo', ['แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg', 'หลังธานอสดีดนิ้ว ฮีโร่ที่เหลือพยายามย้อนผลของการสูญเสียนั้น', 'ตอนจบของเส้นเรื่องยาวที่แฟนชุดเดิมตามมาหลายปี'),
  ],
  2020: [
    film(2020, 'soul', 'Soul', 'Pete Docter', ['แอนิเมชัน'], 'https://upload.wikimedia.org/wikipedia/en/3/39/Soul_%282020_film%29_poster.jpg', 'ครูดนตรีแจ๊สเกือบได้เล่นโชว์ในฝันก็เสียชีวิต และต้องพาวิญญาณดื้อคนหนึ่งกลับไปหาว่าชีวิตมีค่าตรงไหน', 'พิกซาร์ที่คุยกับผู้ใหญ่มากกว่าเด็ก เรื่องความฝันกับวันที่ธรรมดา'),
    film(2020, 'nomadland', 'Nomadland', 'Chloé Zhao', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/a/a5/Nomadland_poster.jpeg', 'หญิงที่เสียทั้งงานและเมืองออกเดินทางด้วยรถแวน ไปอยู่กับชุมชนคนเร่ร่อนตามงานฤดูกาล', 'ดราม่าเงียบที่ได้ภาพยนตร์ยอดเยี่ยม ดูชีวิตคนที่ระบบเศรษฐกิจทิ้งไว้'),
    film(2020, 'minari', 'Minari', 'Lee Isaac Chung', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/8/8a/Minari_%28film%29.png', 'ครอบครัวเกาหลีย้ายไปทำฟาร์มในอาร์คันซอ ยายมาอยู่ด้วย และทั้งบ้านต้องปรับตัวกับที่ดินกับกันและกัน', 'หนังครอบครัวอบอุ่นที่ไม่ได้ปิดตาเรื่องความเสี่ยงของการเริ่มใหม่'),
    film(2020, 'promising', 'Promising Young Woman', 'Emerald Fennell', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/0/06/Promising_Young_Woman_poster.jpg', 'หญิงสาวใช้เวลากลางคืนล่อคนที่คิดว่าตัวเองเป็นผู้ชายดี ๆ ให้เห็นว่าความดีนั้นบางแค่ไหน', 'ระทึกที่แต่งหน้าเป็นคอมเมดี้ แต่โกรธเรื่องความรุนแรงทางเพศชัดมาก'),
    film(2020, 'invisible-man', 'The Invisible Man', 'Leigh Whannell', ['สยองขวัญ'], 'https://upload.wikimedia.org/wikipedia/en/3/3a/The_Invisible_Man_%282020_film%29_-_release_poster.jpg', 'หญิงหนีแฟนที่ควบคุมเธอได้ไม่นาน ก็เริ่มถูกอะไรบางอย่างที่มองไม่เห็นตามรังควาน', 'เอามนุษย์ล่องหนมาเล่าเป็นเรื่องความรุนแรงในความสัมพันธ์'),
    film(2020, 'another-round', 'Another Round', 'Thomas Vinterberg', ['ดราม่า', 'ตลก'], 'https://upload.wikimedia.org/wikipedia/en/e/ea/Another_Round_%28film%29.jpg', 'ครูมัธยมสี่คนทดลองดื่มให้มีแอลกอฮอล์ในเลือดตลอดวัน เพื่อดูว่าชีวิตจะกลับมามีประกายไหม', 'หนังเดนมาร์กที่ทั้งขำและเศร้า ได้มาดส์ มิกเคลเซนในฉากเต้นปิดเรื่อง'),
    film(2020, 'tenet', 'Tenet', 'Christopher Nolan', ['ไซไฟ', 'แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/1/14/Tenet_movie_poster.jpg', 'สายลับได้เครื่องมือที่ทำเวลาเดินย้อน และต้องหยุดสงครามที่ยังมาไม่ถึง', 'โนแลนเล่นกับเวลาแบบที่ต้องดูแล้วค่อยเรียงเหตุการณ์ทีหลัง'),
  ],
  2021: [
    film(2021, 'dune-2021', 'Dune', 'Denis Villeneuve', ['ไซไฟ'], 'https://upload.wikimedia.org/wikipedia/en/8/8e/Dune_%282021_film%29.jpg', 'พอล อเทรดีสย้ายไปดาวทะเลทรายอาร์ราคิสพร้อมครอบครัว แล้วการเมืองเรื่องเครื่องเทศก็กลืนบ้านของเขา', 'ครึ่งแรกของมหากาพย์ที่ภาพและเสียงใหญ่พอจะพาคนที่ไม่ได้อ่านนิยาย'),
    film(2021, 'no-way-home', 'Spider-Man: No Way Home', 'Jon Watts', ['แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/0/00/Spider-Man_No_Way_Home_poster.jpg', 'หลังชื่อของปีเตอร์ถูกเปิด เขาขอให้เวทมนตร์ลบความจำของโลก แล้วคนจากจักรวาลอื่นก็หลุดเข้ามา', 'ภาคที่แฟนสไปเดอร์แมนหลายยุคได้เห็นตัวละครเก่ากลับมาพร้อมผลที่ตามมา'),
    film(2021, 'licorice', 'Licorice Pizza', 'Paul Thomas Anderson', ['โรแมนติก', 'ตลก'], 'https://upload.wikimedia.org/wikipedia/en/3/3c/LicoricePizzaPoster.jpeg', 'วัยรุ่นในหุบเขาซานเฟอร์นันโดปี 1973 ชวนผู้หญิงที่แก่กว่าไปทำธุรกิจสารพัด และชอบกันแบบยังไม่ลงตัว', 'หนังวัยรุ่นของพี.ที.แอนเดอร์สันที่ทั้งกวนและอบอุ่น'),
    film(2021, 'coda', 'CODA', 'Siân Heder', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/8/89/Coda_poster.jpeg', 'ลูกสาวคนเดียวที่ได้ยินในครอบครัวชาวประมงหูหนวก อยากไปเรียนดนตรีแต่บ้านยังต้องพึ่งเธอเป็นล่าม', 'ดราม่าครอบครัวที่ได้ภาพยนตร์ยอดเยี่ยม และเพลงเป็นทางออกของเรื่อง'),
    film(2021, 'encanto', 'Encanto', 'Jared Bush, Byron Howard', ['แอนิเมชัน'], 'https://upload.wikimedia.org/wikipedia/en/8/83/Encanto_poster.jpg', 'มีร์ราเบลเป็นคนเดียวในบ้านที่ไม่มีพลังวิเศษ และต้องหาว่าของขวัญของครอบครัวกำลังพังเพราะอะไร', 'แอนิเมชันเพลงที่เด็กฮัมตามได้ และผู้ใหญ่เห็นแรงกดดันในบ้าน'),
    film(2021, 'worst-person', 'The Worst Person in the World', 'Joachim Trier', ['ดราม่า', 'โรแมนติก'], 'https://upload.wikimedia.org/wikipedia/en/5/54/The_Worst_Person_in_the_World_%28film%29.jpg', 'หญิงวัยใกล้สามสิบในออสโลเปลี่ยนงาน เปลี่ยนคนรัก และยังตอบไม่ได้ว่าอยากใช้ชีวิตแบบไหน', 'หนังนอร์เวย์ที่ตรงกับความรู้สึกยังไม่โตทั้งที่อายุเลยวัยเรียนมาแล้ว'),
  ],
  2022: [
    film(2022, 'eeaao', 'Everything Everywhere All at Once', 'Daniel Kwan, Daniel Scheinert', ['ไซไฟ', 'ตลก'], 'https://upload.wikimedia.org/wikipedia/en/1/1e/Everything_Everywhere_All_at_Once.jpg', 'แม่ค้าซักรีดถูกดึงเข้าสงครามหลายจักรวาล ระหว่างวิ่งหนีก็ต้องเคลียร์เรื่องภาษี ผัว และลูกสาว', 'ทั้งบ้าและซึ้ง ได้ภาพยนตร์ยอดเยี่ยมจากเรื่องครอบครัวที่แฝงในมุกมัลติเวิร์ส'),
    film(2022, 'banshees', 'The Banshees of Inisherin', 'Martin McDonagh', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/6/6e/The_Banshees_of_Inisherin.jpg', 'บนเกาะเล็กในไอร์แลนด์ เพื่อนสนิทประกาศเลิกคบกันเฉย ๆ แล้วอีกฝ่ายไม่ยอมให้จบง่าย', 'แมคดอนนาห์ทำให้เรื่องงอนกันเป็นโศกนาฏกรรมที่ทั้งขำและเจ็บ'),
    film(2022, 'top-gun', 'Top Gun: Maverick', 'Joseph Kosinski', ['แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/1/13/Top_Gun_Maverick_Poster.jpg', 'เมฟเวอริกกลับไปฝึกนักบินรุ่นใหม่สำหรับภารกิจที่แทบเป็นไปไม่ได้ และต้องเผชิญลูกชายของเพื่อนเก่า', 'แอ็กชันเครื่องบินที่ถ่ายของจริง และภาคต่อที่คนไม่ได้ดูภาคแรกก็ยังลุ้นได้'),
    film(2022, 'aftersun', 'Aftersun', 'Charlotte Wells', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/1/11/Aftersun.jpg', 'ผู้หญิงย้อนดูเทปวันหยุดกับพ่อตอนเธอยังเป็นเด็ก และเริ่มเห็นความเศร้าที่วันนั้นเธอยังอ่านไม่ออก', 'หนังเงียบมากเกี่ยวกับพ่อกับลูก ดูจบแล้วยังค้าง'),
    film(2022, 'the-batman', 'The Batman', 'Matt Reeves', ['อาชญากรรม'], 'https://upload.wikimedia.org/wikipedia/en/f/ff/The_Batman_%28film%29_poster.jpg', 'แบทแมนปีที่สองในก็อธัมตามหาฆาตกรที่ทิ้งปริศนา และพบว่าครอบครัวเวย์นไม่ขาวอย่างที่เขาจำ', 'นักสืบมืด ๆ มากกว่าชุดเกราะต่อยเอเลียน'),
    film(2022, 'rrr', 'RRR', 'S. S. Rajamouli', ['แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg', 'นักปฏิวัติสองคนในอินเดียยุคอาณานิคมเป็นเพื่อนกันโดยไม่รู้ว่าอีกฝ่ายอยู่คนละภารกิจ', 'แอ็กชันอินเดียที่เต้น ระเบิด และมิตรภาพใหญ่เท่าจอ'),
  ],
  2023: [
    film(2023, 'oppenheimer', 'Oppenheimer', 'Christopher Nolan', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg', 'นักฟิสิกส์ผู้นำโครงการสร้างระเบิดปรมาณู ต้องอยู่กับผลของการจุดไฟนั้นและการไต่สวนที่ตามมา', 'โนแลนเล่าประวัติศาสตร์ด้วยความเร็วของหนังระทึก และได้ภาพยนตร์ยอดเยี่ยม'),
    film(2023, 'poor-things', 'Poor Things', 'Yorgos Lanthimos', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/f/f3/Poor_Things_poster.jpg', 'หญิงที่ถูกชุบชีวิตด้วยสมองใหม่เดินทางออกจากบ้านแพทย์ เพื่อเรียนรู้โลก ร่างกาย และเสรีภาพของตัวเอง', 'แลนธิมอสทำเทพนิยายผู้ใหญ่ที่ทั้งตลกและไม่สุภาพ'),
    film(2023, 'boy-heron', 'The Boy and the Heron', 'Hayao Miyazaki', ['แอนิเมชัน'], 'https://upload.wikimedia.org/wikipedia/en/4/41/How_Do_You_Live_poster.jpg', 'เด็กชายสูญเสียแม่ช่วงสงคราม แล้วตามนกกระสาเข้าไปในโลกที่กฎของความเป็นและความตายไม่เหมือนโลกคน', 'มิยาซากิกลับมาด้วยเรื่องครอบครัวและความสูญเสียในแบบฝัน'),
    film(2023, 'past-lives', 'Past Lives', 'Celine Song', ['โรแมนติก'], 'https://upload.wikimedia.org/wikipedia/en/d/da/Past_Lives_film_poster.png', 'เพื่อนสมัยเด็กจากเกาหลีกับนิวยอร์กได้เจอกันอีกครั้งหลังผ่านไปหลายชีวิต และต้องดูว่าความผูกพันเก่ายังเหลือที่ว่างไหม', 'หนังรักที่ผู้ใหญ่และเงียบ ไม่เร่งให้ใครทิ้งชีวิตปัจจุบัน'),
    film(2023, 'across-verse', 'Spider-Man: Across the Spider-Verse', 'Joaquim Dos Santos, Kemp Powers, Justin K. Thompson', ['แอนิเมชัน', 'แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/b/b4/Spider-Man-_Across_the_Spider-Verse_poster.jpg', 'ไมลส์ข้ามโลกไปเจอสไปเดอร์แมนคนอื่น ๆ แล้วพบว่าการเป็นฮีโร่มีบทที่เขาไม่ยอมเดินตาม', 'ภาคต่อที่ภาพจัดกว่าเดิม และกล้าขัดกับสูตรของหนังฮีโร่'),
    film(2023, 'anatomy', 'Anatomy of a Fall', 'Justine Triet', ['ดราม่า', 'อาชญากรรม'], 'https://upload.wikimedia.org/wikipedia/en/8/88/Anatomy_of_a_Fall_%282023%29_film_poster.jpg', 'สามีนักเขียนตกบันไดเสียชีวิต ภรรยาถูกตั้งข้อหา และลูกชายที่ตามองไม่เห็นต้องเป็นพยานในบ้านของตัวเอง', 'หนังศาลฝรั่งเศสที่ได้ปาล์มทองคำ ดูแล้วไม่รู้ว่าเชื่อใคร'),
    film(2023, 'barbie', 'Barbie', 'Greta Gerwig', ['ตลก'], 'https://upload.wikimedia.org/wikipedia/en/0/0b/Barbie_2023_poster.jpg', 'บาร์บี้ในโลกของเล่นเริ่มคิดถึงความตาย แล้วต้องออกไปโลกมนุษย์เพื่อหาว่าเธอเป็นใครนอกจากตุ๊กตา', 'คอมเมดี้สีจัดที่ขายของเล่นไปพร้อมกับล้อเรื่องผู้หญิงต้องเป็นให้ครบ'),
    film(2023, 'godzilla-minus', 'Godzilla Minus One', 'Takashi Yamazaki', ['ไซไฟ'], 'https://upload.wikimedia.org/wikipedia/en/e/e0/Godzilla_Minus_One_Poster.jpeg', 'ญี่ปุ่นเพิ่งแพ้สงครามก็ต้องรับมือก็อดซิลลา และอดีตนักบินคามิกาเซะที่ได้โอกาสแก้ความละอายของตัวเอง', 'ก็อดซิลลาที่เน้นคนบนพื้นดินเท่ากับสัตว์ประหลาด'),
  ],
  2024: [
    film(2024, 'dune-2', 'Dune: Part Two', 'Denis Villeneuve', ['ไซไฟ'], 'https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg', 'พอลเข้ากับเฟรเมนและถูกผลักให้เป็นผู้กอบกู้ ขณะที่สงครามศักดิ์สิทธิ์เริ่มก่อตัว', 'ครึ่งหลังของดูนที่ทั้งใหญ่และมืดกว่าภาคแรก'),
    film(2024, 'anora', 'Anora', 'Sean Baker', ['ดราม่า', 'ตลก'], 'https://upload.wikimedia.org/wikipedia/en/2/2b/Anora_%282024_film%29_poster.jpg', 'นักเต้นในนิวยอร์กแต่งงานกับลูกชายโอลิการ์ครัสเซีย แล้วครอบครัวฝั่งเจ้าบ่าวก็ไม่ยอมให้เรื่องจบง่าย', 'ได้ภาพยนตร์ยอดเยี่ยมปีนั้น จากเรื่องรักที่กลายเป็นการไล่ล่าและการเจรจา'),
    film(2024, 'substance', 'The Substance', 'Coralie Fargeat', ['สยองขวัญ'], 'https://upload.wikimedia.org/wikipedia/en/f/ff/The_Substance_poster.jpg', 'ดาราที่วงการเริ่มทิ้งได้ยาที่สร้างตัวตนที่เด็กกว่าขึ้นมาจากร่างตัวเอง แต่ทั้งสองต้องสลับกันใช้ชีวิต', 'หนังสยองร่างกายที่โกรธมาตรฐานความสวยและอายุในวงการบันเทิง'),
    film(2024, 'challengers', 'Challengers', 'Luca Guadagnino', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/b/b4/Challengers_2024_poster.jpeg', 'คู่รักนักเทนนิสกับเพื่อนเก่ากลับมาเจอกันในนัดชิงที่ความสัมพันธ์ทั้งสามคนยังไม่จบ', 'กัวดาญีโนทำให้กีฬาเป็นเรื่องความอยากและการแข่งกันของคนสามคน'),
    film(2024, 'inside-out-2', 'Inside Out 2', 'Kelsey Mann', ['แอนิเมชัน'], 'https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg', 'ไรลีย์เข้าสู่วัยรุ่น และความวิตกกังวลกับอารมณ์ใหม่ ๆ ก็ย้ายเข้ามาอยู่ในหัวของเธอ', 'ภาคต่อที่เด็กโตดูแล้วเจอตัวเอง ส่วนพ่อแม่เห็นว่าวัยนี้เสียงในหัวดังขึ้น'),
    film(2024, 'conclave', 'Conclave', 'Edward Berger', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/7/76/Conclave_film_poster.jpg', 'พระคาร์ดินัลต้องปิดห้องเลือกสันตะปาปาองค์ใหม่ ขณะที่ความลับของผู้สมัครแต่ละคนรั่วออกมา', 'หนังการเมืองในโบสถ์ ที่ระทึกแบบห้องประชุมไม่ใช่ฉากไล่ล่า'),
    film(2024, 'wild-robot', 'The Wild Robot', 'Chris Sanders', ['แอนิเมชัน'], 'https://upload.wikimedia.org/wikipedia/en/7/70/The_Wild_Robot_poster.jpg', 'หุ่นยนต์บริการตกเกาะและต้องเลี้ยงลูกห่าน จนเรียนรู้ที่จะอยู่กับป่าที่ไม่ได้เขียนไว้ในโปรแกรม', 'แอนิเมชันครอบครัวอบอุ่นเรื่องการเป็นพ่อแม่ทั้งที่ไม่ได้เกิดมาเพื่อสิ่งนั้น'),
    film(2024, 'wicked', 'Wicked', 'Jon M. Chu', ['ผจญภัย'], 'https://upload.wikimedia.org/wikipedia/en/3/3c/Wicked_%282024_film%29_poster.png', 'ก่อนที่แม่มดจะกลายเป็นตัวร้ายแห่งออซ สองนักเรียนเวทมนตร์เป็นเพื่อนกันในโรงเรียนที่โลกกำลังแบ่งฝักแบ่งฝ่าย', 'หนังเพลงจากละครเวทีที่สีและเพลงใหญ่พอสำหรับจอโรง'),
  ],
  2025: [
    film(2025, 'ne-zha-2', 'Ne Zha 2', 'Jiaozi', ['แอนิเมชัน', 'แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/b/b6/Ne_Zha_2_poster.jpg', 'นาจาต้องออกผจญภัยต่อในตำนานจีนฉบับแอนิเมชันที่คนดูทั่วโลกมากที่สุดเรื่องหนึ่งของปี', 'แอนิเมชันจีนที่ทั้งมันและมีตัวละครจำง่าย ไม่ต้องเคยดูภาคแรกก็เริ่มภาคนี้ได้พอประมาณ'),
    film(2025, 'f1', 'F1', 'Joseph Kosinski', ['แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/3/38/F1_%282025_film%29.png', 'นักขับเก่ากลับเข้าสูตรวันเพื่อช่วยทีมที่กำลังจะหมดอนาคต และต้องแบ่งรถกับดาวรุ่ง', 'หนังแข่งรถที่ถ่ายในสนามจริง จังหวะเร็วแบบที่คอซินสกีทำในท็อปกัน'),
    film(2025, 'superman-2025', 'Superman', 'James Gunn', ['แอ็กชัน'], 'https://upload.wikimedia.org/wikipedia/en/3/32/Superman_%282025_film%29_poster.jpg', 'เจมส์ กันน์เริ่มจักรวาลดีซีใหม่ด้วยซูเปอร์แมนที่ต้องพิสูจน์ว่าความหวังยังมีที่ในโลกที่ชินกับข่าวร้าย', 'ซูเปอร์ฮีโร่ที่เลือกเล่นกับความใจดีมากกว่าความมืด'),
    film(2025, 'wicked-2', 'Wicked: For Good', 'Jon M. Chu', ['ผจญภัย'], 'https://upload.wikimedia.org/wikipedia/en/b/bf/Wicked_For_Good_poster.jpg', 'เรื่องของเอลฟาบากับกลินดาเดินถึงช่วงที่ออซเริ่มเรียกคนหนึ่งว่าแม่มดชั่ว', 'ภาคจบของหนังเพลงที่คนดูภาคแรกค้างไว้'),
    film(2025, 'httyd-2025', 'How to Train Your Dragon', 'Dean DeBlois', ['ผจญภัย'], 'https://upload.wikimedia.org/wikipedia/en/8/80/How_To_Train_Your_Dragon_2025_Poster.jpg', 'ฮิคคัพเจอมังกรที่ชาวเกาะกลัว และมิตรภาพนั้นทำให้เขากล้าขัดกับพ่อ', 'ฉบับคนแสดงของแอนิเมชันที่หลายคนโตมาด้วย'),
    film(2025, 'lilo-stitch', 'Lilo & Stitch', 'Dean Fleischer Camp', ['ผจญภัย'], 'https://upload.wikimedia.org/wikipedia/en/5/56/Lilo_%26_Stitch_2025_Theatrical_Poster.jpg', 'เด็กสาวฮาวายรับเลี้ยงสิ่งที่คิดว่าเป็นหมา แต่จริง ๆ แล้วเป็นตัวทดลองจากอวกาศที่กำลังหนี', 'หนังครอบครัวที่หัวใจยังเป็นการอยู่ด้วยกันของพี่น้อง'),
    film(2025, 'weapons', 'Weapons', 'Zach Cregger', ['สยองขวัญ'], 'https://upload.wikimedia.org/wikipedia/en/6/6d/Weapons_film_2025.jpeg', 'เด็กทั้งห้องเรียนหายไปในคืนเดียว เหลือแค่คนเดียว และเมืองเล็กต้องหาว่าเกิดอะไรขึ้น', 'หนังสยองที่ค่อย ๆ ต่อชิ้นส่วนจากหลายมุมมอง'),
    film(2025, 'accident', 'It Was Just an Accident', 'Jafar Panahi', ['ดราม่า'], 'https://upload.wikimedia.org/wikipedia/en/8/84/Un_Simple_Accident_2025.jpeg', 'ชายคนหนึ่งคิดว่าได้เจอผู้คุมที่เคยทรมานเขา และต้องตัดสินใจว่าจะทำอะไรกับคนที่อาจเป็นคนผิดตัว', 'ปานาฮีได้ปาล์มทองคำจากเรื่องแค้นที่ไม่ได้ตอบง่าย ๆ'),
    film(2025, 'minecraft', 'A Minecraft Movie', 'Jared Hess', ['ผจญภัย'], 'https://upload.wikimedia.org/wikipedia/en/6/66/A_Minecraft_Movie_poster.jpg', 'คนธรรมดาหลุดเข้าโลกบล็อกที่ทุกอย่างสร้างและพังได้ และต้องหาทางกลับพร้อมเพื่อนที่ไม่เข้าพวก', 'หนังจากเกมที่คนดูปีนั้นมาก เพราะโลกในจอคุ้นกับคนที่เคยเล่น'),
  ],
}
