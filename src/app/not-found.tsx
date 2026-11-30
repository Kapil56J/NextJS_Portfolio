import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GradientOrb from "@/components/ui/GradientOrb";
import GradientText from "@/components/ui/GradientText";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80dvh] items-center overflow-hidden pt-24">
      <GradientOrb color="purple" className="left-1/2 top-1/3 h-[480px] w-[480px] -translate-x-1/2" />
      <div className="container-page relative text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          This page <GradientText>doesn&apos;t exist.</GradientText>
        </h1>
        <p className="mt-4 text-muted">The link may be outdated, or the page has moved.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            Back home
          </Link>
          <Link href="/work" className="btn btn-secondary">
            View work
          </Link>
        </div>
      </div>
    </section>
  );
}
