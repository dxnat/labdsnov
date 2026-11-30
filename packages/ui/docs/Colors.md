# Colors (สี)

## Purpose

สีทั้งหมดของระบบเป็น token ใน `packages/tokens/tokens.css` (แพ็กเกจ `@designil/labdsnov-tokens`) มีค่าสำหรับโหมดสว่างและโหมดมืด ห้ามใช้ค่าสีตรง ๆ (เช่น `#f97316` หรือ `oklch(...)`) ในคอมโพเนนต์หรือหน้าจอ

## Three layers of tokens

1. **Primitive tokens** (`--palette-*`, หน้านี้): จานสีดิบ เช่น `--palette-orange-700`, `--palette-olive-950` ไม่มีโหมดสว่าง/มืด ใช้ได้เฉพาะใน semantic token เท่านั้น ห้ามใช้ในคอมโพเนนต์หรือหน้าจอ
2. **Semantic tokens** (หน้านี้): สีตามความหมาย เช่น `--primary`, `--muted-foreground`, `--destructive` ชี้ไปที่ primitive และเลือก primitive คนละตัวในโหมดสว่างกับโหมดมืด เปลี่ยนที่นี่แล้วทุกคอมโพเนนต์เปลี่ยนตาม
3. **Component tokens** (ดู [Component tokens](./ComponentTokens.md)): สีของแต่ละส่วนของคอมโพเนนต์ เช่น `--button-primary-bg` ชี้ไปที่ semantic token เปลี่ยนเพื่อปรับคอมโพเนนต์เดียว

ทุกคู่สีที่ใช้จริงผ่าน WCAG 2.2 AA ทั้งสองโหมด ดู [Accessibility](./Accessibility.md)

## How to use

- **ในแอปที่ใช้ Tailwind**: `bg-(--primary)`, `text-(--muted-foreground)` ใช้ได้เสมอ ส่วนชื่อสั้น (`bg-primary`) ต้องมี `@theme inline` ในแอป (ดู [Getting started](./GettingStarted.md))
- **ใน CSS ปกติ**: `color: var(--muted-foreground)`
- **ตัวอักษรต้องคู่กับพื้นของมัน**: บน `--primary` ใช้ `--primary-foreground`, บน `--card` ใช้ `--card-foreground` ไม่จับคู่ข้ามกัน
- **`--destructive` / `--success` / `--warning`** ใช้เป็นสีตัวอักษร หรือเป็นพื้นจาง (10% ในโหมดสว่าง, 20% ในโหมดมืด) คู่กับตัวอักษรสีเดียวกัน ไม่ใช้เป็นพื้นทึบใต้ตัวอักษรขาว
- **`--border` vs `--control-border`**: `--border` สำหรับเส้นตกแต่ง (ขอบ Card, เส้นคั่น, ตาราง) ส่วนขอบที่บอกว่า "ตรงนี้คือช่องกรอก/ตัวเลือก" ต้องใช้ `--control-border` ซึ่งเข้มพอ (3:1)
- **อย่าบอกความหมายด้วยสีอย่างเดียว**: สถานะ เช่น ความเสี่ยงสูง ต้องมีข้อความหรือไอคอนด้วยเสมอ

## Primitive tokens

ชื่อตามสเกลของ Tailwind (สี-ระดับ) แต่ใช้ prefix `--palette-` เพื่อไม่ทับ `--color-*` ของ Tailwind ในแอป สีที่ตรงกับ Tailwind ใช้ระดับเดียวกัน สีที่ปรับเอง (ส่วนใหญ่เพื่อให้ผ่าน WCAG AA) ใช้ระดับที่ใกล้ที่สุดที่ยังว่าง (เช่น `olive-550`) จึงอาจไม่เท่ากับสีชื่อเดียวกันของ Tailwind ดูคอลัมน์ "เทียบกับ Tailwind"

เพิ่ม primitive เมื่อ semantic token ต้องการสีที่ยังไม่มีเท่านั้น ไม่ต้องเติมให้ครบทุกระดับ

<!-- generated:primitive -->

| Token                   | ค่า                           | เทียบกับ Tailwind                     |
| ----------------------- | ---------------------------- | ----------------------------------- |
| `--palette-white`       | `oklch(1 0 0)`               | ขาว                                 |
| `--palette-white-a10`   | `oklch(1 0 0 / 10%)`         | ขาวโปร่ง 10%                         |
| `--palette-white-a15`   | `oklch(1 0 0 / 15%)`         | ขาวโปร่ง 15%                         |
| `--palette-neutral-50`  | `oklch(0.985 0 0)`           | ตรงกับ `neutral-50`                  |
| `--palette-olive-50`    | `oklch(0.988 0.003 106.5)`   | ตรงกับ `olive-50`                    |
| `--palette-olive-100`   | `oklch(0.966 0.005 106.5)`   | ตรงกับ `olive-100`                   |
| `--palette-olive-200`   | `oklch(0.93 0.007 106.5)`    | ตรงกับ `olive-200`                   |
| `--palette-olive-350`   | `oklch(0.8 0.02 106.9)`      | ระดับนี้ไม่มีใน Tailwind                 |
| `--palette-olive-400`   | `oklch(0.737 0.021 106.9)`   | ตรงกับ `olive-400`                   |
| `--palette-olive-500`   | `oklch(0.6 0.02 106.9)`      | ค่าต่างจาก `olive-500` ของ Tailwind   |
| `--palette-olive-550`   | `oklch(0.55 0.015 106.9)`    | ระดับนี้ไม่มีใน Tailwind                 |
| `--palette-olive-600`   | `oklch(0.5 0.027 107.3)`     | ค่าต่างจาก `olive-600` ของ Tailwind   |
| `--palette-olive-650`   | `oklch(0.45 0.03 106.9)`     | ระดับนี้ไม่มีใน Tailwind                 |
| `--palette-olive-800`   | `oklch(0.286 0.016 107.4)`   | ตรงกับ `olive-800`                   |
| `--palette-olive-900`   | `oklch(0.228 0.013 107.4)`   | ตรงกับ `olive-900`                   |
| `--palette-olive-950`   | `oklch(0.153 0.006 107.1)`   | ตรงกับ `olive-950`                   |
| `--palette-zinc-100`    | `oklch(0.967 0.001 286.375)` | ตรงกับ `zinc-100`                    |
| `--palette-zinc-800`    | `oklch(0.274 0.006 286.033)` | ตรงกับ `zinc-800`                    |
| `--palette-zinc-900`    | `oklch(0.21 0.006 285.885)`  | ตรงกับ `zinc-900`                    |
| `--palette-orange-50`   | `oklch(0.98 0.016 73.684)`   | ตรงกับ `orange-50`                   |
| `--palette-orange-500`  | `oklch(0.705 0.187 47.604)`  | ค่าต่างจาก `orange-500` ของ Tailwind  |
| `--palette-orange-700`  | `oklch(0.553 0.195 38.402)`  | ตรงกับ `orange-700`                  |
| `--palette-orange-950`  | `oklch(0.205 0.05 40)`       | ค่าต่างจาก `orange-950` ของ Tailwind  |
| `--palette-red-400`     | `oklch(0.75 0.16 22.216)`    | ค่าต่างจาก `red-400` ของ Tailwind     |
| `--palette-red-700`     | `oklch(0.505 0.2 27.325)`    | ค่าต่างจาก `red-700` ของ Tailwind     |
| `--palette-green-500`   | `oklch(0.75 0.16 150)`       | ค่าต่างจาก `green-500` ของ Tailwind   |
| `--palette-green-700`   | `oklch(0.49 0.12 150)`       | ค่าต่างจาก `green-700` ของ Tailwind   |
| `--palette-amber-400`   | `oklch(0.82 0.15 80)`        | ค่าต่างจาก `amber-400` ของ Tailwind   |
| `--palette-amber-800`   | `oklch(0.5 0.12 60)`         | ค่าต่างจาก `amber-800` ของ Tailwind   |
| `--palette-teal-500`    | `oklch(0.72 0.11 190)`       | ค่าต่างจาก `teal-500` ของ Tailwind    |
| `--palette-teal-700`    | `oklch(0.52 0.1 190)`        | ค่าต่างจาก `teal-700` ของ Tailwind    |
| `--palette-blue-400`    | `oklch(0.7 0.14 262)`        | ค่าต่างจาก `blue-400` ของ Tailwind    |
| `--palette-blue-700`    | `oklch(0.5 0.17 262)`        | ค่าต่างจาก `blue-700` ของ Tailwind    |
| `--palette-fuchsia-400` | `oklch(0.72 0.17 330)`       | ค่าต่างจาก `fuchsia-400` ของ Tailwind |
| `--palette-fuchsia-700` | `oklch(0.52 0.19 330)`       | ค่าต่างจาก `fuchsia-700` ของ Tailwind |
| `--palette-lime-500`    | `oklch(0.78 0.17 135)`       | ค่าต่างจาก `lime-500` ของ Tailwind    |
| `--palette-lime-700`    | `oklch(0.55 0.15 135)`       | ค่าต่างจาก `lime-700` ของ Tailwind    |

<!-- /generated:primitive -->

## Semantic tokens

ค่าในตารางคือ primitive ที่ token ชี้ไป สีโปร่งแสงเป็น primitive แยก เช่น `--palette-white-a10` คือขาวโปร่ง 10%

<!-- generated:semantic -->

| Token                    | โหมดสว่าง               | โหมดมืด                 | ใช้กับ                                                    |
| ------------------------ | ---------------------- | ---------------------- | ------------------------------------------------------- |
| `--background`           | `--palette-white`      | `--palette-olive-950`  | พื้นหน้า                                                   |
| `--foreground`           | `--palette-olive-950`  | `--palette-olive-50`   | ตัวอักษรหลัก                                               |
| `--card`                 | `--palette-white`      | `--palette-olive-900`  | พื้น Card                                                 |
| `--card-foreground`      | `--palette-olive-950`  | `--palette-olive-50`   | ตัวอักษรใน Card                                           |
| `--popover`              | `--palette-white`      | `--palette-olive-900`  | พื้นกล่องลอย (Popover, เมนู, Dialog)                        |
| `--popover-foreground`   | `--palette-olive-950`  | `--palette-olive-50`   | ตัวอักษรในกล่องลอย                                         |
| `--primary`              | `--palette-orange-700` | `--palette-orange-500` | สีหลักของแบรนด์ (ส้ม): ปุ่มหลัก, ตัวเลือกที่เลือกแล้ว, ลิงก์           |
| `--primary-foreground`   | `--palette-orange-50`  | `--palette-orange-950` | ตัวอักษรบน `--primary`                                    |
| `--secondary`            | `--palette-zinc-100`   | `--palette-zinc-800`   | พื้นปุ่ม/ป้ายรอง                                             |
| `--secondary-foreground` | `--palette-zinc-900`   | `--palette-neutral-50` | ตัวอักษรบน `--secondary`                                  |
| `--muted`                | `--palette-olive-100`  | `--palette-olive-800`  | พื้นจาง (แคปซูลแท็บ, Skeleton, ราง Progress)                |
| `--muted-foreground`     | `--palette-olive-600`  | `--palette-olive-400`  | ตัวอักษรรอง: คำอธิบาย, placeholder, หัวข้อกลุ่ม                |
| `--accent`               | `--palette-olive-100`  | `--palette-olive-800`  | พื้นรายการที่ไฮไลต์ในเมนู                                     |
| `--accent-foreground`    | `--palette-olive-900`  | `--palette-olive-50`   | ตัวอักษรบน `--accent`                                     |
| `--destructive`          | `--palette-red-700`    | `--palette-red-400`    | ข้อผิดพลาด การกระทำที่ลบหรือย้อนกลับไม่ได้ (ใช้เป็นตัวอักษรหรือพื้นจาง) |
| `--success`              | `--palette-green-700`  | `--palette-green-500`  | สำเร็จ ความเสี่ยงต่ำ (ใช้เป็นตัวอักษรหรือพื้นจาง)                  |
| `--warning`              | `--palette-amber-800`  | `--palette-amber-400`  | รอดำเนินการ ความเสี่ยงปานกลาง (ใช้เป็นตัวอักษรหรือพื้นจาง)        |
| `--border`               | `--palette-olive-200`  | `--palette-white-a10`  | เส้นตกแต่ง: ขอบ Card, เส้นคั่น, ตาราง (ไม่ต้องผ่าน 3:1)         |
| `--input`                | `--palette-olive-200`  | `--palette-white-a15`  | พื้นจางของช่องกรอก (ใช้แบบโปร่งแสง)                          |
| `--control-border`       | `--palette-olive-500`  | `--palette-olive-550`  | ขอบที่บอกว่าเป็นช่องกรอกหรือตัวควบคุม (ต้องผ่าน 3:1)              |
| `--ring`                 | `--palette-olive-650`  | `--palette-olive-350`  | สีวงแหวน focus                                           |

<!-- /generated:semantic -->

## Chart colors

ใช้ตามลำดับ 1 → 5 แต่ละสีต่างโทนกันและผ่าน 3:1 กับพื้นหน้าและพื้น `Card` ทั้งสองโหมด ใส่ป้ายชื่อหรือ legend เสมอ ดู [Chart](../src/components/Chart/Chart.md)

<!-- generated:chart -->

| Token       | โหมดสว่าง                | โหมดมืด                  | ใช้กับ                  |
| ----------- | ----------------------- | ----------------------- | --------------------- |
| `--chart-1` | `--palette-orange-700`  | `--palette-orange-500`  | สีกราฟชุดที่ 1: ส้ม (สีหลัก) |
| `--chart-2` | `--palette-teal-700`    | `--palette-teal-500`    | สีกราฟชุดที่ 2: เขียวอมฟ้า  |
| `--chart-3` | `--palette-blue-700`    | `--palette-blue-400`    | สีกราฟชุดที่ 3: น้ำเงิน     |
| `--chart-4` | `--palette-fuchsia-700` | `--palette-fuchsia-400` | สีกราฟชุดที่ 4: ชมพูม่วง    |
| `--chart-5` | `--palette-lime-700`    | `--palette-lime-500`    | สีกราฟชุดที่ 5: เขียว      |

<!-- /generated:chart -->

TODO: ยังไม่ได้ตรวจว่าแยกสีได้สำหรับผู้ที่มองเห็นสีผิดปกติ

## Sidebar tokens

มาจากแอป ยังไม่มีคอมโพเนนต์ในไลบรารีใช้

<!-- generated:sidebar -->

| Token                          | โหมดสว่าง               | โหมดมืด                 | ใช้กับ                                 |
| ------------------------------ | ---------------------- | ---------------------- | ------------------------------------ |
| `--sidebar`                    | `--palette-olive-50`   | `--palette-olive-900`  | พื้นแถบข้าง (สำหรับแอป ยังไม่มีคอมโพเนนต์ใช้) |
| `--sidebar-foreground`         | `--palette-olive-950`  | `--palette-olive-50`   | ตัวอักษรในแถบข้าง                       |
| `--sidebar-primary`            | `--palette-orange-700` | `--palette-orange-500` | สีหลักในแถบข้าง                         |
| `--sidebar-primary-foreground` | `--palette-orange-50`  | `--palette-orange-950` | ตัวอักษรบน `--sidebar-primary`         |
| `--sidebar-accent`             | `--palette-olive-100`  | `--palette-olive-800`  | รายการที่ไฮไลต์ในแถบข้าง                 |
| `--sidebar-accent-foreground`  | `--palette-olive-900`  | `--palette-olive-50`   | ตัวอักษรบน `--sidebar-accent`          |
| `--sidebar-border`             | `--palette-olive-200`  | `--palette-white-a10`  | เส้นในแถบข้าง                          |
| `--sidebar-ring`               | `--palette-olive-650`  | `--palette-olive-350`  | วงแหวน focus ในแถบข้าง                |

<!-- /generated:sidebar -->

## Dark mode

- ใส่ class `dark` ที่ `<html>` (เช่น `next-themes` ด้วย `attribute="class"`) ทุก token เปลี่ยนเป็นค่าโหมดมืดเอง
- ใส่ `dark` ที่ element ย่อยก็ได้ ส่วนนั้นจะเป็นโหมดมืดทั้ง semantic และ component token
- ในโหมดมืด `--primary` สว่างขึ้นและ `--primary-foreground` เป็นสีเข้ม เพื่อให้ปุ่มหลักและตัวเลือกที่เลือกแล้วเห็นชัดบนพื้นมืด

ตารางในหน้านี้สร้างจาก `packages/tokens/tokens.css` ด้วย `pnpm tokens:docs` อย่าแก้ในตารางโดยตรง
