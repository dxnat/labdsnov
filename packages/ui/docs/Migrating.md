# ย้ายเวอร์ชัน (Migrating)

หน้านี้บอกว่าตอนขึ้นเวอร์ชันที่มีของ deprecated หรือขึ้น major แอปต้องแก้อะไรบ้าง เรียงจากใหม่ไปเก่า

กติกาของ repo นี้ (`RELEASING.md`): ของที่จะลบต้อง deprecate ใน minor ก่อน อยู่อย่างน้อยหนึ่ง minor แล้วค่อยลบใน major ถัดไป ช่วงที่ deprecated อยู่ console จะเตือนครั้งเดียวตอน development แอปจึงมีเวลาย้ายก่อนถึง major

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

ให้ codemod แก้ให้ (มีตั้งแต่ 2.0.0) หรือแก้เองตามตารางก็ได้
