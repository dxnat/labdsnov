# TextLink (ลิงก์ในข้อความ)

## Purpose

ลิงก์ไปหน้าอื่นหรือส่วนอื่นของหน้า ที่อยู่ในประโยคหรืออยู่บรรทัดของตัวเอง เช่น "ดูรายการทั้งหมด"

## Import and usage

**ตั้งค่าครั้งเดียวในแอป** (ใช้ร่วมกันทุกคอมโพเนนต์):

1. ติดตั้ง `@designil/labdsnov` (`pnpm add @designil/labdsnov`) พร้อม `react` และ `react-dom` 19
2. import สไตล์ครั้งเดียวที่ root layout: `import "@designil/labdsnov/styles.css"`
3. กำหนดตัวแปร `--font-heading` (แอปใช้ IBM Plex Sans Thai) และใส่ class `dark` ที่ `<html>` เมื่อต้องการโหมดมืด

```tsx
import Link from "next/link"
import { TextLink } from "@designil/labdsnov"

;<TextLink render={<Link href="/funds" />}>ดูกองทุนทั้งหมด</TextLink>
```

- ลิงก์ของ framework (เช่น `Link` ของ Next.js) ใส่ใน `render` ลิงก์ธรรมดาใช้ `href` ได้เลย: `<TextLink href="#contact">…</TextLink>`
- ถ้าใส่ `render` ไม่ได้ ใช้ `textLinkVariants()` เป็น class: `<Link className={textLinkVariants()}>`
- มีเส้นใต้เสมอ คนที่แยกสีไม่ออกก็รู้ว่าเป็นลิงก์ (WCAG 1.4.1)

## When to use

- ลิงก์ในประโยค เช่น "ติดต่อฝ่ายบริการสมาชิก"
- ลิงก์บรรทัดเดียวใต้เนื้อหา เช่น "ดูเงินสมทบทั้งหมด" ใต้ Card
- ใช้แทน `Button variant="link"` และ `buttonVariants({ variant: "link" })` ที่ deprecated ตั้งแต่ 1.2.0

## When not to use

- **ทำงานในหน้าเดิม เช่น บันทึก ลบ เปิด dialog**: ใช้ `Button` (`variant="ghost"` ถ้าอยากให้เบา)
- **ลิงก์ที่ต้องเด่นเท่าปุ่ม เช่น "สมัครสมาชิก"**: ใช้ `<a>` หรือ `Link` กับ `buttonVariants()` (ดู story `AsLink` ของ Button)
- **เมนูหลักของแอป**: ใช้ `NavigationMenu`

## Props and variants

ไม่มี variant หรือ size ขนาดตัวอักษรและความสูงบรรทัดตามข้อความรอบ ๆ

- `href` และ prop อื่นของ `<a>` ใส่ได้ตามปกติ
- `render`: element ที่จะใช้แทน `<a>` เช่น `<Link href="…" />`
- `className` ใส่เพิ่มได้

## Tokens used

ค่าทั้งหมดมาจาก `packages/tokens/tokens.css`

### Component tokens

token เฉพาะของคอมโพเนนต์นี้ ชี้ไปที่ semantic token ด้านล่าง เปลี่ยนที่นี่เพื่อปรับเฉพาะคอมโพเนนต์นี้ (โหมดมืด "–" = ใช้ค่าเดียวกับโหมดสว่าง)

| Token                  | โหมดสว่าง       | โหมดมืด | ใช้ใน               |
| ---------------------- | -------------- | ------ | ------------------ |
| `--text-link-fg`       | `--primary`    | –      | ตัวอักษรลิงก์          |
| `--text-link-hover-fg` | `--foreground` | –      | ตัวอักษรลิงก์ตอน hover |
| `--focus-ring`         | `--ring`       | –      | วงโฟกัส             |

### Semantic tokens

| Token          | โหมดสว่าง               | โหมดมืด                 |
| -------------- | ---------------------- | ---------------------- |
| `--primary`    | `--palette-orange-700` | `--palette-orange-500` |
| `--foreground` | `--palette-olive-950`  | `--palette-olive-50`   |
| `--ring`       | `--palette-olive-650`  | `--palette-olive-350`  |

## Example

จาก story `InText`:

```tsx
<p>
  ยอดเงินอัปเดตทุกวันทำการ ถ้าตัวเลขไม่ตรงกับที่คาดไว้{" "}
  <TextLink href="#contact">ติดต่อฝ่ายบริการสมาชิก</TextLink> ได้ทุกวันจันทร์ถึงศุกร์
</p>
```
