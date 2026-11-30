# ย้ายเวอร์ชัน (Migrating)

หน้านี้บอกว่าตอนขึ้นเวอร์ชันที่มีของ deprecated หรือขึ้น major แอปต้องแก้อะไรบ้าง เรียงจากใหม่ไปเก่า

กติกาของ repo นี้ (`RELEASING.md`): ของที่จะลบต้อง deprecate ใน minor ก่อน อยู่อย่างน้อยหนึ่ง minor แล้วค่อยลบใน major ถัดไป ช่วงที่ deprecated อยู่ console จะเตือนครั้งเดียวตอน development แอปจึงมีเวลาย้ายก่อนถึง major

## 2.0.0: `Button variant="link"` ถูกลบแล้ว

**เกิดอะไรขึ้น**: ไม่มี `variant="link"` ใน `Button` และ `buttonVariants()` แล้ว ถ้ายังใช้อยู่ TypeScript จะแจ้ง error ตอน build ส่วนแอปที่ไม่ได้ใช้ TypeScript ปุ่มจะไม่มีสไตล์ link

**ก่อนขึ้น 2.0.0**: อัปเป็น 1.2.0 ก่อน แล้วดูว่า console เตือนเรื่อง `variant "link"` ตรงไหนบ้าง ทุกที่ที่เตือนคือที่ต้องแก้

**แก้ด้วย codemod** (รันในโฟลเดอร์ของแอป แล้วดู diff ก่อน commit):

```bash
npx jscodeshift --parser=tsx --extensions=tsx,ts,jsx,js \
  -t https://raw.githubusercontent.com/dxnat/labdsnov/main/codemods/2.0.0-text-link.ts src
npx prettier --write src
```

codemod แก้สามอย่าง:

1. `buttonVariants({ variant: "link", className })` เป็น `textLinkVariants({ className })` (ตัด `size` กับ `fullWidth` ทิ้ง เพราะลิงก์ในข้อความไม่มีขนาดปุ่ม)
2. `<Button variant="link">` เป็น `<Button variant="ghost">`
3. import จาก `@designil/labdsnov`: เพิ่ม `textLinkVariants` และเอา `buttonVariants` ออกถ้าไม่มีที่ไหนใช้แล้ว

`variant` ที่เป็นตัวแปร เช่น `variant={quiet}` codemod ไม่แตะ แต่จะพิมพ์บอกไฟล์และบรรทัดไว้ให้คนตรวจ

**token**: `--button-link-fg` ยังอยู่ใน `@designil/labdsnov-tokens` แต่ deprecated แล้ว ไม่มีคอมโพเนนต์ไหนใช้ ถ้าแอปใช้ token นี้เอง ให้เปลี่ยนเป็น `--text-link-fg` ก่อน tokens ขึ้น major ถัดไป

## 1.2.0: `Button variant="link"` deprecated

**เกิดอะไรขึ้น**: `variant="link"` ของ `Button` และ `buttonVariants({ variant: "link" })` ยังใช้ได้ แต่ console เตือนตอน development และจะถูกลบใน 2.0.0

**ทำไม**:

- ปุ่มที่หน้าตาเหมือนลิงก์ทำให้คนคิดว่ากดแล้วจะไปหน้าอื่น
- พอใส่ `buttonVariants({ variant: "link" })` ให้ `<a>` ลิงก์ได้ความสูง 36px และระยะขอบของปุ่มมาด้วย วางในประโยคแล้วบรรทัดเบี้ยว
- เส้นใต้ขึ้นแค่ตอน hover คนที่แยกสีไม่ออกจึงไม่รู้ว่าเป็นลิงก์ (WCAG 1.4.1)

**แก้ยังไง**: ใช้ `TextLink` ที่เพิ่มมาใน 1.2.0

| เดิม                                                                | ใหม่                                                                                            |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| `<Link href="/x" className={buttonVariants({ variant: "link" })}>` | `<TextLink render={<Link href="/x" />}>` หรือ `<Link href="/x" className={textLinkVariants()}>` |
| `<a href="#x" className={buttonVariants({ variant: "link" })}>`    | `<TextLink href="#x">`                                                                         |
| `<Button variant="link" onClick={…}>` (ทำงานในหน้าเดิม)              | `<Button variant="ghost" onClick={…}>`                                                         |

`buttonVariants({ variant: "link", className: "self-start" })` ที่มี `className` ด้วย ย้าย `className` ตามไปเป็น `textLinkVariants({ className: "self-start" })`

แก้เองตามตาราง หรือรอใช้ codemod ของ 2.0.0 ก็ได้ (ดูหัวข้อด้านบน)
