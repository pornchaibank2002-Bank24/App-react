import { User } from 'lucide-react'

// รูปโปรไฟล์กลม ใช้ทั้งเมนู หน้าโปรไฟล์ และหน้าแอดมิน
// ถ้ายังไม่มีรูป โชว์ไอคอนคนบนพื้นทราย ตามโจทย์ที่ให้มีรูป default
function UserAvatar({
  src,
  name,
  size = 'md',
}: {
  src?: string | null
  name?: string
  size?: 'sm' | 'md' | 'lg'
}) {
  const box = size === 'lg' ? 'size-24' : size === 'sm' ? 'size-8' : 'size-10'
  const icon = size === 'lg' ? 'size-10' : size === 'sm' ? 'size-4' : 'size-5'

  if (src) {
    return (
      <img
        src={src}
        alt={name ? `รูปโปรไฟล์ของ ${name}` : 'รูปโปรไฟล์'}
        className={`${box} rounded-full object-cover ring-1 ring-black/5`}
      />
    )
  }

  return (
    <span
      aria-hidden={name ? undefined : true}
      aria-label={name ? `รูปโปรไฟล์เริ่มต้นของ ${name}` : 'รูปโปรไฟล์เริ่มต้น'}
      className={`${box} inline-flex items-center justify-center rounded-full bg-sand-deep text-ash ring-1 ring-black/5`}
    >
      <User className={icon} strokeWidth={1.75} />
    </span>
  )
}

export default UserAvatar
