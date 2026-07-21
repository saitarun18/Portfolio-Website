import Link from "next/link";
import { Home, Search } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-[8rem] font-bold leading-none tracking-tighter text-gradient sm:text-[12rem]">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold sm:text-3xl">This page drifted off-orbit</h1>
      <p className="mt-3 max-w-md text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s
        get you back on track.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <ButtonLink href="/" variant="glow">
          <Home className="h-4 w-4" /> Back home
        </ButtonLink>
        <ButtonLink href="/projects" variant="secondary">
          <Search className="h-4 w-4" /> Browse projects
        </ButtonLink>
      </div>
      <Link href="/contact" className="mt-6 text-sm text-secondary hover:text-foreground">
        …or report a broken link
      </Link>
    </div>
  );
}
