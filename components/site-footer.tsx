import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t py-8 text-xs text-muted-foreground">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <address className="space-y-1.5 not-italic">
          <p className="text-sm font-medium text-foreground">{site.legalName}</p>
          <p>
            Commercial License No.{" "}
            <span className="font-mono text-foreground/80">{site.licenseNumber}</span>
          </p>
          <p>{site.address}</p>
        </address>
        <nav className="flex gap-5 sm:pt-0.5">
          <Link href="/terms/" className="hover:text-foreground">
            Terms
          </Link>
          <Link href="/privacy/" className="hover:text-foreground">
            Privacy
          </Link>
          <a href={site.github} target="_blank" rel="noreferrer" className="hover:text-foreground">
            GitHub
          </a>
        </nav>
      </div>
      <p className="mt-6 border-t border-border/50 pt-4 text-muted-foreground/70">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
