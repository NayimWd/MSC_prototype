import Link from "next/link";
import { UserX } from "lucide-react";
import { Container } from "@/components/ui/page-header";
import { buttonStyles } from "@/components/ui/button";

export default function TeacherNotFound() {
  return (
    <Container className="grid place-items-center py-24 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
          <UserX className="size-7" />
        </div>
        <h1 className="text-2xl font-bold">Teacher not found</h1>
        <p className="max-w-sm text-muted-foreground">
          This profile does not exist or the link is incorrect. শিক্ষকের প্রোফাইল খুঁজে পাওয়া যায়নি।
        </p>
        <Link href="/teachers" className={buttonStyles("primary")}>
          All teachers
        </Link>
      </div>
    </Container>
  );
}
