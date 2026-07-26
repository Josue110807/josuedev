import Link from "next/link";
import { ArrowLeft } from "@/components/Icons";

export function BackToPortfolio() {
  return (
    <Link href="/#proyectos" className="fixed left-4 top-4 z-50 flex items-center gap-2 rounded-full border border-black/10 bg-white/90 px-4 py-2 text-sm font-bold text-zinc-900 shadow-lg backdrop-blur transition hover:-translate-y-0.5">
      <ArrowLeft className="size-4" /> JosueDev
    </Link>
  );
}
