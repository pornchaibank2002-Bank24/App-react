import type { ComponentProps } from 'react'
import { Input } from './ui/input'

// ช่องกรอกของหน้า Sign up และ Log in
// ป้ายอยู่เหนือช่อง ข้อความผิดพลาดอยู่ใต้ช่อง ตามโจทย์ข้อ 3 และตัวอย่างใน Figma
function AuthField({
  id,
  label,
  error,
  className,
  ...props
}: {
  id: string
  label: string
  error?: string
} & ComponentProps<typeof Input>) {
  const errorId = `${id}-error`

  return (
    <label className="grid gap-1.5 text-left text-sm text-copy" htmlFor={id}>
      {label}
      <Input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`h-11 rounded-full bg-white px-4 ${error ? 'border-destructive' : 'border-line'} ${className ?? ''}`}
        {...props}
      />
      {error ? (
        <span id={errorId} className="text-xs leading-5 text-destructive">
          {error}
        </span>
      ) : null}
    </label>
  )
}

export default AuthField
