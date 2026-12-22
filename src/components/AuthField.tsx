import type { ComponentProps } from 'react'
import { Input } from './ui/input'

// ช่องกรอกหนึ่งช่องของหน้า Sign up และ Log in
// LoginPage กับ RegisterPage ไม่ได้วาด <input> เอง
// ส่ง label, value, onChange และ error มาที่คอมโพเนนต์นี้
//
// ทำไมแยกไฟล์
// สองหน้าใช้โครงเดียวกัน: ป้ายอยู่เหนือช่อง ข้อความผิดอยู่ใต้ช่อง
// ถ้าเขียนซ้ำในแต่ละหน้า เวลาปรับขอบแดงหรือข้อความผิด ต้องแก้สองที่
//
// error มาจาก state ของหน้า ไม่ได้ตรวจในไฟล์นี้
// หน้าเป็นคนรู้ว่าอีเมลผิดหรือรหัสสั้น แล้วส่งข้อความมาโชว์
function AuthField({
  id,
  label,
  error,
  className,
  ...props
}: {
  id: string // ใช้ผูกป้ายกับช่อง และใช้เป็นรหัสของข้อความผิด
  label: string // ชื่อที่คนอ่านเห็นเหนือช่อง เช่น Email
  error?: string // ไม่ส่งมาแปลว่าช่องนี้ยังไม่ผิด
} & ComponentProps<typeof Input>) {
  // รหัสข้อความผิด ช่องจะชี้มาที่ span นี้ผ่าน aria-describedby
  // โปรแกรมอ่านหน้าจอจะอ่านข้อความผิดคู่กับชื่อช่อง
  const errorId = `${id}-error`

  return (
    // htmlFor ทำให้คลิกที่คำว่า Email แล้วเคอร์เซอร์ไปอยู่ในช่อง
    <label className="grid gap-1.5 text-left text-sm text-copy" htmlFor={id}>
      {label}
      <Input
        id={id}
        // aria-invalid เป็น true เมื่อมีข้อความผิด
        // Input ใน ui/input.tsx ใช้ค่านี้เปลี่ยนขอบเป็นสีแดง
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`h-11 rounded-full bg-white px-4 ${error ? 'border-destructive' : 'border-line'} ${className ?? ''}`}
        // props ที่เหลือคือ type, value, onChange, placeholder จากหน้าที่เรียก
        {...props}
      />
      {/* ไม่มี error จะไม่สร้างบรรทัดนี้ กันช่องว่างเปล่าใต้ช่องที่ยังถูก */}
      {error ? (
        <span id={errorId} className="text-xs leading-5 text-destructive">
          {error}
        </span>
      ) : null}
    </label>
  )
}

export default AuthField
