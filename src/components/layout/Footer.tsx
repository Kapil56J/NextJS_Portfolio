import Link from "next/link";
import { Mail } from "lucide-react";
import BrandIcon from "@/components/ui/BrandIcon";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, NAV_ITEMS } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="font-mono text-sm font-semibold tracking-[0.18em] text-foreground">
            KAPIL<span className="text-gradient">.DEV</span>
          </Link>
          <p className="mt-2 text-sm text-subtle">
            &copy; {year} Kapil Jadhav. Built with Next.js &amp; TypeScript.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-muted">
          <a href={`mailto:${EMAIL}`} aria-label="Email Kapil" className="hover:text-foreground">
            <Mail size={18} aria-hidden="true" />
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hover:text-foreground"
          >
            <BrandIcon name="github" />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="hover:text-foreground"
          >
            <BrandIcon name="linkedin" />
          </a>
        </div>
      </div>
    </footer>
  );
}
