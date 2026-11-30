import Link from "next/link"
import { Button, buttonVariants } from "@designil/labdsnov"

export default function Home({ quiet }: { quiet: "link" | "ghost" }) {
  return (
    <main>
      <Button>เพิ่มเงินสมทบ</Button>
      <Button variant="link" onClick={() => {}}>
        ซ่อนรายละเอียด
      </Button>
      <Button variant={quiet}>ซ่อน</Button>
      <Link
        href="/lab-ds-demo"
        className={buttonVariants({ variant: "link", className: "self-start" })}
      >
        ดูปุ่มทุกแบบจาก labdsnov
      </Link>
      <a
        href="#terms"
        className={buttonVariants({ variant: "link", size: "sm" })}
      >
        เงื่อนไข
      </a>
    </main>
  )
}
