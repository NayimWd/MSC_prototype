import Link from "next/link";
import { UserX } from "lucide-react";
import { Container } from "@/components/ui/page-header";
import { buttonStyles } from "@/components/ui/button";

export default function StudentNotFound() {
  return (
    <Container className="grid place-items-center py-24 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
          <UserX className="size-7" />
        </div>
        <h1 className="text-2xl font-bold">Student or class not found</h1>
        <p className="max-w-sm text-muted-foreground">
          Please pick a class from the list. শ্রেণি বা শিক্ষার্থী খুঁজে পাওয়া যায়নি।
        </p>
        <Link href="/students" className={buttonStyles("primary")}>
          All classes
        </Link>
      </div>
    </Container>
  );
}
