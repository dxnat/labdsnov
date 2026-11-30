import Link from "next/link"
import { Button, textLinkVariants } from "@designil/labdsnov"

export default function Home({ quiet }: { quiet: "link" | "ghost" }) {
  return (
    <main>
      <Button>เพิ่มเงินสมทบ</Button>
      <Button variant="ghost" onClick={() => {}}>
        ซ่อนรายละเอียด
      </Button>
      <Button variant={quiet}>ซ่อน</Button>
      <Link
        href="/lab-ds-demo"
        className={textLinkVariants({
          className: "self-start",
        })}
      >
        ดูปุ่มทุกแบบจาก labdsnov
      </Link>
      <a href="#terms" className={textLinkVariants()}>
        เงื่อนไข
      </a>
    </main>
  )
}
