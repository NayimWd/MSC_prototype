import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { Container } from "@/components/ui/page-header";
import { buttonStyles } from "@/components/ui/button";

export default function NoticeNotFound() {
  return (
    <Container className="grid place-items-center py-24 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
          <FileQuestion className="size-7" />
        </div>
        <h1 className="text-2xl font-bold">Notice not found</h1>
        <p className="max-w-sm text-muted-foreground">
          This notice may have been removed or the link is incorrect. নোটিশটি খুঁজে পাওয়া যায়নি।
        </p>
        <Link href="/notices" className={buttonStyles("primary")}>
          All notices
        </Link>
      </div>
    </Container>
  );
}
