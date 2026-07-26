import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";

const themes = {
  restaurant: {
    top: "bg-[#e8d4b8]",
    page: "bg-[#15100c]",
    accent: "bg-[#e29d57]",
    line: "bg-[#f6e8d5]",
    muted: "bg-[#6d5a4b]",
  },
  barber: {
    top: "bg-[#dfe5e4]",
    page: "bg-[#0c1112]",
    accent: "bg-[#d2af67]",
    line: "bg-[#eef2f1]",
    muted: "bg-[#617071]",
  },
  clinic: {
    top: "bg-[#dcecff]",
    page: "bg-[#f7fbff]",
    accent: "bg-[#2b74e8]",
    line: "bg-[#174172]",
    muted: "bg-[#b7c9dc]",
  },
};

export function ProjectPreview({ title, category, href, theme }: { title: string; category: string; href: string; theme: keyof typeof themes }) {
  const t = themes[theme];
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.035] transition duration-500 hover:-translate-y-2 hover:border-blue-500/40">
      <div className={`relative aspect-[16/10] overflow-hidden ${t.page}`}>
        <div className={`absolute inset-x-0 top-0 h-8 ${t.top} opacity-95`} />
        <div className="absolute left-5 right-5 top-4 flex items-center justify-between">
          <div className={`h-2.5 w-18 rounded-full ${t.line} opacity-85`} />
          <div className="flex gap-2"><span className={`size-2 rounded-full ${t.muted}`} /><span className={`size-2 rounded-full ${t.muted}`} /><span className={`size-2 rounded-full ${t.muted}`} /></div>
        </div>
        <div className="absolute inset-x-7 top-17 grid grid-cols-[1.15fr_.85fr] items-center gap-6">
          <div>
            <div className={`mb-3 h-2 w-20 rounded-full ${t.accent}`} />
            <div className={`mb-2 h-5 w-full rounded-md ${t.line} opacity-95`} />
            <div className={`mb-5 h-5 w-3/4 rounded-md ${t.line} opacity-75`} />
            <div className={`mb-2 h-2 w-full rounded-full ${t.muted} opacity-70`} />
            <div className={`mb-5 h-2 w-4/5 rounded-full ${t.muted} opacity-70`} />
            <div className={`h-8 w-24 rounded-full ${t.accent}`} />
          </div>
          <div className={`aspect-square rounded-[28%_72%_60%_40%/40%_35%_65%_60%] ${t.accent} opacity-90 shadow-2xl transition duration-700 group-hover:rotate-6 group-hover:scale-105`} />
        </div>
        <div className="absolute inset-x-7 bottom-5 grid grid-cols-3 gap-3">
          {[0,1,2].map((item) => <span key={item} className={`h-9 rounded-lg ${t.muted} opacity-35`} />)}
        </div>
      </div>
      <div className="flex items-center justify-between gap-5 p-6">
        <div><p className="mb-1 text-xs font-bold uppercase tracking-[.2em] text-blue-400">{category}</p><h3 className="text-xl font-bold text-white">{title}</h3></div>
        <Link href={href} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 text-white transition group-hover:border-blue-500 group-hover:bg-blue-600" aria-label={`Ver demo de ${title}`}><ArrowUpRight /></Link>
      </div>
    </article>
  );
}
