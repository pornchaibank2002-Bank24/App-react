import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { cn } from "cn"

// เมนูแบบกดเปิด จาก Dropdown Menu ของ shadcn (ฐานเป็น Base UI)
// ไฟล์นี้อยู่คู่กับ select.tsx และ input.tsx เพราะเป็นชิ้นส่วนสำเร็จรูป ไม่ใช่หน้าเว็บ
// NavBar เอาไปทำปุ่มสามขีดขวาบน: Trigger คือไอคอน, Content คือแผงที่โผล่
// Root ไม่ได้ใส่สไตล์ มันแค่จำว่าแผงเปิดหรือปิด แล้วส่งต่อให้ลูก
// เหตุผลที่ห่อ Base UI ไว้: จุดที่เรียกใช้ได้ชื่อและสไตล์ชุดเดียวกับ Select
// ไม่ต้องไปประกอบ Portal กับ Positioner เองทุกหน้า
function DropdownMenu({ ...props }: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

// ปุ่มที่กดเพื่อเปิดเมนู สไตล์มาจาก className ของจุดที่เรียกใช้
function DropdownMenuTrigger({ ...props }: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

// แผงเมนูที่โผล่เมื่อกดปุ่ม ค่าเริ่มต้นอยู่ใต้ปุ่ม ห่าง 4px
// Portal เรนเดอร์แผงนอกลำดับ DOM ของพ่อแม่ เพื่อไม่ให้แถบเมนูตรึงด้านบนตัดแผงทิ้ง
function DropdownMenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  className,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<
    MenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <MenuPrimitive.Portal>
      {/* Positioner วางแผงให้ชิดปุ่มตาม side, align และระยะห่าง */}
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          className={cn(
            // กล่องเมนู: กว้างอย่างน้อยเท่าเนื้อหา เลื่อนได้ มีเงาและแอนิเมชันเปิดปิด
            "z-50 max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

// กรอบรวมรายการเป็นกลุ่ม className ที่ส่งมาทับระยะขอบได้
function DropdownMenuGroup({ ...props }: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
}

// ข้อความหัวกลุ่ม ตัวเล็กและสีจาง ไม่ใช่ปุ่ม
function DropdownMenuLabel({
  className,
  inset,
  ...props
}: MenuPrimitive.GroupLabel.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn("px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7", className)}
      {...props}
    />
  )
}

// หนึ่งแถวในเมนู ที่กดแล้วทำคำสั่ง ไม่ได้พาไปหน้าอื่น
function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: MenuPrimitive.Item.Props & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        // แถวเต็มความกว้าง เปลี่ยนสีเมื่อโฟกัส แถวที่ปิดใช้งานกดไม่ได้
        "relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

// แถวที่เป็นลิงก์ เรนเดอร์เป็น <a> ใช้พาไปหน้าอื่นในเว็บ เช่น หน้าแรกหรือเดือนนี้
// ต่างจาก DropdownMenuItem ที่เป็นปุ่มคำสั่ง ไม่ได้เปลี่ยนที่อยู่
function DropdownMenuLinkItem({
  className,
  ...props
}: MenuPrimitive.LinkItem.Props) {
  return (
    <MenuPrimitive.LinkItem
      data-slot="dropdown-menu-link-item"
      className={cn(
        "relative flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

// เส้นแบ่งระหว่างกลุ่มในเมนู คลิกไม่ได้
function DropdownMenuSeparator({
  className,
  ...props
}: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

// ข้อความลัดชิดขวาของแถว เช่น ⌘K ไม่ได้ทำให้คีย์ลัดทำงานเอง
function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn("ml-auto text-xs tracking-widest text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
}
