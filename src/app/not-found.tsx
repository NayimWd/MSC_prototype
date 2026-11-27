import Link from "next/link";
import { Compass } from "lucide-react";
import { Container } from "@/components/ui/page-header";
import { buttonStyles } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="grid place-items-center py-24 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="grid size-16 place-items-center rounded-2xl bg-primary/10 text-primary">
          <Compass className="size-8" />
        </div>
        <h1 className="text-3xl font-bold">404 — Page not found</h1>
        <p className="max-w-md text-muted-foreground">
          The page you are looking for does not exist or may have moved. পৃষ্ঠাটি খুঁজে পাওয়া যায়নি।
        </p>
        <Link href="/" className={buttonStyles("primary")}>
          Back to home
        </Link>
      </div>
    </Container>
  );
}
