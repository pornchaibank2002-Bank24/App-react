import { useEffect, useRef } from 'react'

// ตัวช่วยปิดแผงที่เปิดค้าง
// MonthMenu กับ YearMenu ใช้ตัวนี้กับตารางเดือนและตารางปี
//
// วิธีใช้
//   const [open, setOpen] = useState(false)
//   const rootRef = useDismissible<HTMLDivElement>(open, () => setOpen(false))
//   return <div ref={rootRef}>ปุ่มและแผงต้องอยู่ในกรอบนี้</div>
//
// ส่งฟังก์ชันปิดตรง ๆ ได้ ไม่ต้องหุ้ม useCallback
// แผงจะปิดเมื่อเกิดอย่างใดอย่างหนึ่ง
// - คลิกหรือแตะนอกกรอบที่ผูก ref ไว้
// - กด Escape
// คลิกที่ปุ่มหรือข้างในแผงจะไม่ปิดจากตัวช่วยนี้ ปุ่มสลับเปิดปิดเอง
export function useDismissible<T extends HTMLElement>(open: boolean, onClose: () => void) {
  // rootRef ชี้กรอบที่ถือว่าเป็น "ข้างใน" ต้องผูกกับ div ที่คลุมทั้งปุ่มและแผง
  const rootRef = useRef<T>(null)
  // เก็บฟังก์ชันปิดไว้ใน ref เพื่อเรียกตัวล่าสุดเสมอ
  // แม้ฟังก์ชันที่ส่งเข้ามาจะถูกสร้างใหม่ทุกครั้งที่คอมโพเนนต์เรนเดอร์
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
/*  
ส่วนนี้เป็นการสร้าง Custom Hook ที่ชื่อว่า useDismissible เพื่อจัดการการปิดเมนูและนำ Logic 
กลับมาใช้ซ้ำได้ในหลาย Component โดยใช้ Generic Type เพื่อให้รองรับ HTML Element ได้หลายประเภท
ฟังก์ชันนี้รับ Parameter สองตัว ได้แก่ open ซึ่งเป็นสถานะการเปิดและปิดเมนู และ onClose ซึ่งเป็น Callback Function สำหรับสั่งปิดเมนู
ภายในมีการใช้ useRef สองตัว ตัวแรกคือ rootRef สำหรับอ้างอิง Element
 ที่ครอบทั้งปุ่มและแผงเมนู เพื่อใช้ตรวจสอบว่าผู้ใช้งานคลิกด้านในหรือด้านนอก 
 ส่วนตัวที่สองคือ onCloseRef สำหรับเก็บฟังก์ชันปิดเมนู และอัปเดตให้เป็นฟังก์ชันตัวล่าสุด เพื่อป้องกันการเรียกใช้ Callback ที่อ้างอิงข้อมูลเก่าครับ
*/


  useEffect(() => {
    // แผงปิดอยู่ไม่ต้องดักการคลิกทั้งหน้า จะได้ไม่ทำงานโดยไม่จำเป็น
    if (!open) return

    // คลิกจุดที่ไม่อยู่ในกรอบ แปลว่าผู้ใช้คลิกข้างนอก จึงปิดแผง
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) onCloseRef.current()
    }

    // กด Escape แล้วปิด ไม่ว่าโฟกัสจะอยู่ที่ใดบนหน้า
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onCloseRef.current()
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    // แผงปิดหรือคอมโพเนนต์ถูกถอดออก ต้องเลิกดักเหตุการณ์
    // ไม่งั้นตัวปิดเก่าจะยังทำงานอยู่หลังเมนูหายไปแล้ว
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return rootRef
}
