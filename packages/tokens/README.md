# @designil/labdsnov-tokens

token ทั้งหมดของ design system [labdsnov](https://github.com/dxnat/labdsnov) เป็น CSS custom properties ธรรมดา ไม่ต้องใช้ React ไม่ต้องใช้ Tailwind ใช้ได้กับ Vue, Svelte, Webflow, HTML ธรรมดา หรืออีเมล

ถ้าแอปใช้ component จาก [`@designil/labdsnov`](https://www.npmjs.com/package/@designil/labdsnov) อยู่แล้ว ไม่ต้องติดตั้งแพ็กเกจนี้เพิ่ม `@designil/labdsnov/styles.css` มี token ครบอยู่แล้ว

## ติดตั้ง

```bash
pnpm add @designil/labdsnov-tokens
```

## ใช้

```css
@import "@designil/labdsnov-tokens/tokens.css";

.price-card {
  background: var(--card);
  color: var(--card-foreground);
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.price-card .cta {
  background: var(--button-primary-bg);
  color: var(--button-primary-fg);
}
```

หรือไม่ต้อง build เลย ดึงจาก CDN สำหรับ prototype:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@designil/labdsnov-tokens/tokens.css"
/>
```

โหมดมืด: ใส่ class `dark` ที่ `<html>` (หรือกล่องที่ครอบ)

## มี token อะไรบ้าง

สามชั้น:

1. **primitive** `--palette-*` เช่น `--palette-orange-700` สีดิบ ใช้ได้เฉพาะใน token ชั้นถัดไป
2. **semantic** เช่น `--background`, `--primary`, `--muted-foreground`, `--border`, `--radius`
3. **component** เช่น `--button-primary-bg`, `--field-border`, `--badge-success-fg`

ชื่อและค่าทุกตัวอยู่ใน [Colors](https://github.com/dxnat/labdsnov/blob/main/packages/ui/docs/Colors.md) และ [Component tokens](https://github.com/dxnat/labdsnov/blob/main/packages/ui/docs/ComponentTokens.md) ทุกคู่สีของตัวอักษรกับพื้นผ่าน WCAG 2.2 AA ทั้งสองโหมด

ในแอปให้ใช้ semantic หรือ component token อย่าใช้ `--palette-*` ตรง ๆ เวลาทีม design system ปรับสี เขาจะให้ semantic token ชี้ไปสีใหม่ แอปที่ใช้ `--primary` ได้สีใหม่เองโดยไม่ต้องแก้อะไร แอปที่ใช้ `--palette-orange-700` ตรง ๆ จะค้างอยู่ที่สีเดิม
