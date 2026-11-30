"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download } from "lucide-react";
import BrandIcon from "@/components/ui/BrandIcon";
import { isNavItemActive } from "@/lib/nav";
import { GITHUB_URL, LINKEDIN_URL, NAV_ITEMS, RESUME_HREF } from "@/lib/constants";

export default function MobileMenu({
  open,
  pathname,
  onClose,
}: {
  open: boolean;
  pathname: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="overflow-hidden border-t border-border md:hidden"
        >
          <nav aria-label="Mobile" className="container-page flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item.href, pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3 py-3 text-base transition-colors hover:bg-white/5 ${
                    active ? "text-foreground" : "text-muted"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="mt-3 flex items-center gap-3 border-t border-border px-3 pt-4">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-muted hover:text-foreground"
              >
                <BrandIcon name="github" size={20} />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-muted hover:text-foreground"
              >
                <BrandIcon name="linkedin" size={20} />
              </a>
              <a
                href={RESUME_HREF}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="btn btn-primary ml-auto !py-2.5"
              >
                <Download size={15} aria-hidden="true" />
                Resume
              </a>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
