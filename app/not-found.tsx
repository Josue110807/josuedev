import Link from "next/link";

export default function NotFound() {
  return <main className="grid min-h-screen place-items-center bg-[#07090f] px-6 text-center text-white"><div><p className="text-sm font-black uppercase tracking-[.25em] text-blue-400">Error 404</p><h1 className="mt-4 text-5xl font-black">Esta página no existe.</h1><p className="mt-4 text-zinc-400">Regresa al portafolio de JosueDev.</p><Link href="/" className="mt-8 inline-flex rounded-full bg-blue-600 px-6 py-3 font-bold">Volver al inicio</Link></div></main>;
}
