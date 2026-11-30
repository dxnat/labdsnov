# labdsnov

ระบบดีไซน์ภาษาไทยที่สร้างบน [shadcn/ui](https://ui.shadcn.com) + [Base UI](https://base-ui.com) + Tailwind CSS v4 แจกเป็นแพ็กเกจ npm [`@designil/labdsnov`](https://www.npmjs.com/package/@designil/labdsnov)

> **repo นี้เป็นงานจากคอร์ส "Design System with AI: Advanced" ของ Designil**
> ใช้เป็นตัวอย่างการสร้าง design system จริงตั้งแต่ต้นจนปล่อยขึ้น npm โดยทำงานร่วมกับ AI
> (Claude Code, Figma MCP)
>
> คอร์สนี้มีสองโปรเจกต์ที่ใช้คู่กัน:
>
> - **labdsnov** (repo นี้): ไลบรารีคอมโพเนนต์ ที่ดึงคอมโพเนนต์ออกมาจากแอปและจัดเป็นระบบ
> - [**labdsnovweek1**](https://github.com/dxnat/labdsnovweek1): แอปตัวอย่าง (พอร์ทัลสมาชิกกองทุนเกษียณ
>   ภาษาไทย, Next.js) ที่ติดตั้งและใช้ไลบรารีนี้

## มีอะไรในนี้

- **47 คอมโพเนนต์**:
  - ส่วนใหญ่พอร์ตจากสไตล์ `base-luma` ของ shadcn ตั้งแต่ Accordion, Button, Dialog, Field, Select ไปจนถึง Tooltip
  - **FundCard** เป็นของแอปเอง
  - **DatePicker** ประกอบจาก Popover + Calendar + Button
- **Token สองชั้น**:
  - semantic token เช่น `--primary`, `--border`
  - component token เช่น `--button-primary-bg`
  - ทุกคู่สีผ่าน WCAG 2.2 AA ทั้งโหมดสว่างและมืด ตรวจด้วย `pnpm tokens:check`
- **ภาษาไทยเป็นหลัก**: ข้อความในคอมโพเนนต์เป็นภาษาไทย วันที่เป็นปี พ.ศ. (เช่น "13 พ.ย. 2569")
- **เอกสารการใช้งาน** (`<Name>.md`) ภาษาไทย ทุกคอมโพเนนต์ บอกว่าใช้เมื่อไร ไม่ใช้เมื่อไร และใช้อะไรแทน แสดงใน Storybook
- **Context layer สำหรับ AI** (`<Name>.dsds.yaml`): ความรู้เดียวกับเอกสารการใช้งาน แต่เขียนเป็นกฎที่มีโครงสร้าง ตามมาตรฐาน [Design System Doc Spec (DSDS)](https://designsystemdocspec.org)
  - กฎแต่ละข้อมีระดับ `must` ถึง `must-not` และมีเหตุผลอ้างอิง (WCAG)
  - บอกว่าอะไรเป็นตัวตรวจกฎข้อนั้น และถ้าใช้ไม่ได้ให้ใช้อะไรแทน
  - ให้ AI อ่านก่อนสร้างหน้าจอหรือ prototype
- **Storybook**: ทุกคอมโพเนนต์มี story และมี play function ตรวจพฤติกรรม
- **Figma Code Connect**: Dev Mode ใน Figma แสดงโค้ดจริงของคอมโพเนนต์
- **CI/CD**: ตรวจทุก PR แล้ว publish ขึ้น npm ให้เอง
  - beta มาจาก branch `develop`
  - stable ออกผ่าน PR "Version Packages" บน `main`
  - ใช้ npm Trusted Publishing ไม่ต้องเก็บ token

## ใช้ในแอป

```bash
pnpm add @designil/labdsnov          # stable
pnpm add @designil/labdsnov@beta     # เวอร์ชันทดลองล่าสุด
```

```tsx
import "@designil/labdsnov/styles.css"
import { Button } from "@designil/labdsnov"

;<Button>บันทึก</Button>
```

การตั้งค่าแอปทั้งหมด (ฟอนต์หัวข้อ, โหมดมืด, `Toaster`, `TooltipProvider`) อยู่ใน
[packages/ui/README.md](packages/ui/README.md) และ [GettingStarted.md](packages/ui/docs/GettingStarted.md)

## โครงสร้าง repo

```
packages/ui/            ไลบรารี @designil/labdsnov (สิ่งที่ publish)
  src/components/<Name>/  คอมโพเนนต์ละโฟลเดอร์: .tsx, .module.css, .stories.tsx, .md, .dsds.yaml
  src/styles/theme.css    ต่อ token เข้ากับ Tailwind (@theme inline)
packages/tokens/        @designil/labdsnov-tokens: token ทั้งหมดเป็น CSS variables ใช้ได้ทุก stack
  src/index.dsds.yaml     จุดเริ่มต้นของ context layer และกฎที่ใช้ร่วมกัน
  docs/                   Guides และ Foundations (ภาษาไทย): สี, token, typography, การเข้าถึง
  figma/                  เทมเพลต Code Connect
  scripts/                tokens:check, dsds:check, check:dist, release
apps/storybook/         ตั้งค่า Storybook (ไม่ publish)
.changeset/             changeset ที่รอออกเวอร์ชันถัดไป
.github/workflows/      ci.yml (ตรวจ) และ release.yml (publish)
```

## พัฒนาในเครื่อง

ต้องมี Node 24 และ pnpm

```bash
pnpm install
pnpm storybook        # http://localhost:6006
```

ก่อนเปิด PR ให้รันชุดเดียวกับที่ CI รัน:

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm tokens:check
pnpm dsds:check
pnpm build
pnpm check:dist
```

ทุก PR ที่เปลี่ยนสิ่งที่ publish ต้องมี changeset (`pnpm changeset`) วิธีเพิ่มคอมโพเนนต์หรือ token และกฎการเขียน style ดูที่
[Contributing.md](packages/ui/docs/Contributing.md)

## เอกสารอื่น

| ไฟล์                                    | เนื้อหา                                                              |
| -------------------------------------- | ------------------------------------------------------------------ |
| [AGENTS.md](AGENTS.md)                 | กฎของ repo สำหรับ AI agent และนักพัฒนา (`CLAUDE.md` import ไฟล์นี้)      |
| [RELEASING.md](RELEASING.md)           | flow ของ beta / stable, กฎ semver ของ design system, การตั้งค่าครั้งแรก |
| [packages/ui/docs/](packages/ui/docs/) | สี, component token, typography, radius, การเข้าถึง (WCAG AA)         |

## License

[MIT](packages/ui/LICENSE)
