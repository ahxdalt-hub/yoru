import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[80svh] flex-col items-center justify-center pt-28 text-center">
      <BrandMark perked className="w-36 -rotate-6" />
      <p className="mt-8 text-label text-shu">404 — Lost after dark</p>
      <h1 className="mt-4 font-serif text-display">
        This page <em className="italic">wandered off.</em>
      </h1>
      <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist/70">
        The address does not exist — but the work is all still where you left
        it.
      </p>
      <Link
        href="/"
        className="mt-8 border-b border-paper/30 pb-2 text-label transition-colors hover:border-shu hover:text-shu"
      >
        Back to YORU
      </Link>
    </div>
  );
}
