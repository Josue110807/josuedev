import Link from "next/link";
import { Header } from "@/components/Header";
import { FadeIn } from "@/components/FadeIn";
import { ContactForm } from "@/components/ContactForm";
import { ProjectPreview } from "@/components/ProjectPreview";
import { ArrowUpRight, Check, Code, Device, Gauge, Globe, Message, Palette, Search, Smartphone, Sparkles, WhatsApp } from "@/components/Icons";
import { siteConfig, whatsappUrl } from "@/lib/site";

const services = [
  { icon: Device, title: "Sitios para negocios", text: "Páginas claras y profesionales que muestran tus servicios, ubicación y contacto." },
  { icon: Smartphone, title: "Diseño responsive", text: "Experiencia impecable en celular, tablet y computadora, donde están tus clientes." },
  { icon: Gauge, title: "Velocidad y SEO", text: "Sitios rápidos, bien estructurados y listos para aparecer en buscadores." },
  { icon: WhatsApp, title: "Contacto directo", text: "Botones de WhatsApp, formularios, mapas y llamados a la acción que convierten." },
  { icon: Palette, title: "Diseño a tu medida", text: "Colores, tipografías y contenido alineados con la identidad de tu negocio." },
  { icon: Code, title: "Soporte y mejoras", text: "Te acompaño después de publicar para ajustes, cambios y nuevas funcionalidades." },
];

const plans = [
  { name: "Esencial", price: "$60", text: "Para comenzar con una presencia profesional.", features: ["Landing page de una sección", "Diseño adaptable a celulares", "Botón de WhatsApp", "Ubicación y horarios", "Publicación en Vercel"], cta: "Quiero empezar", featured: false },
  { name: "Negocio", price: "$95", text: "La opción ideal para pequeños negocios.", features: ["Hasta 5 secciones", "Servicios o menú", "Galería de imágenes", "Formulario de contacto", "SEO básico", "2 rondas de cambios"], cta: "Cotizar mi web", featured: true },
  { name: "Pro", price: "$140", text: "Para una presencia más completa y personalizada.", features: ["Todo el plan Negocio", "Página o sección adicional", "Animaciones personalizadas", "Integración avanzada", "Optimización de rendimiento", "30 días de soporte"], cta: "Hablar del proyecto", featured: false },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Header />

      <section id="inicio" className="noise relative flex min-h-screen items-center border-b border-white/8 pt-24">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute left-1/2 top-1/3 size-[34rem] -translate-x-1/2 rounded-full bg-blue-600/18 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/8 px-4 py-2 text-sm font-semibold text-blue-300">
              <span className="size-2 animate-pulse rounded-full bg-blue-400" /> Disponible para nuevos proyectos
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-[.98] tracking-[-.05em] text-white sm:text-6xl lg:text-[5.4rem]">
              Tu negocio merece una web que <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-300 bg-clip-text text-transparent">sí venda.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
              Creo páginas web modernas, rápidas y diseñadas para que pequeños negocios se vean profesionales y conviertan visitas en clientes.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-bold text-white shadow-[0_12px_45px_rgba(37,99,235,.35)] transition hover:-translate-y-1 hover:bg-blue-500">
                Cotizar mi página <ArrowUpRight className="size-5" />
              </a>
              <Link href="#proyectos" className="flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-white/10">Ver proyectos</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-zinc-500">
              {["Sin pagos mensuales obligatorios", "Diseño adaptado a celular", "Atención personalizada"].map((item) => <span key={item} className="flex items-center gap-2"><Check className="size-4 text-blue-400" />{item}</span>)}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:mx-0">
            <div className="absolute -inset-5 rounded-[3rem] bg-blue-600/15 blur-2xl" />
            <div className="relative rotate-[1.5deg] overflow-hidden rounded-[2rem] border border-white/10 bg-[#11141d] p-3 shadow-2xl shadow-black/60 transition duration-700 hover:rotate-0">
              <div className="flex h-10 items-center gap-2 px-3"><span className="size-2.5 rounded-full bg-red-400"/><span className="size-2.5 rounded-full bg-amber-400"/><span className="size-2.5 rounded-full bg-emerald-400"/><div className="ml-3 h-5 flex-1 rounded-full bg-white/6"/></div>
              <div className="relative overflow-hidden rounded-2xl bg-[#f5f7fb] p-6 text-zinc-950 sm:p-9">
                <div className="mb-10 flex items-center justify-between"><div className="font-black">NORTE<span className="text-blue-600">.</span></div><div className="flex gap-5 text-[9px] font-bold text-zinc-500"><span>SERVICIOS</span><span>TRABAJOS</span><span>CONTACTO</span></div></div>
                <div className="grid grid-cols-[1.1fr_.9fr] items-center gap-7">
                  <div><p className="mb-3 text-[9px] font-black uppercase tracking-[.2em] text-blue-600">Diseño que impulsa</p><div className="text-3xl font-black leading-none tracking-tight sm:text-4xl">Haz que tu negocio destaque.</div><div className="mt-4 h-2.5 w-full rounded-full bg-zinc-200"/><div className="mt-2 h-2.5 w-4/5 rounded-full bg-zinc-200"/><button className="mt-6 rounded-full bg-zinc-950 px-5 py-3 text-[10px] font-bold text-white">CONOCER MÁS →</button></div>
                  <div className="relative aspect-square"><div className="absolute inset-3 rounded-[38%_62%_45%_55%/55%_40%_60%_45%] bg-blue-600"/><div className="absolute inset-11 rotate-12 rounded-3xl border-8 border-white/70"/><div className="absolute bottom-4 left-0 rounded-xl bg-white p-3 shadow-xl"><p className="text-[8px] font-bold text-zinc-400">CLIENTES</p><p className="text-lg font-black">+42%</p></div></div>
                </div>
                <div className="mt-10 grid grid-cols-3 gap-3">{["Rápido", "Moderno", "Responsive"].map((x) => <div key={x} className="rounded-xl bg-white p-3 text-center text-[9px] font-bold shadow-sm">{x}</div>)}</div>
              </div>
            </div>
            <div className="absolute -bottom-7 -left-5 rounded-2xl border border-white/10 bg-[#11141d]/95 p-4 shadow-xl backdrop-blur sm:-left-10"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-emerald-500/15 text-emerald-400"><Gauge /></span><div><p className="text-xs text-zinc-500">Rendimiento</p><p className="font-bold text-white">Optimizado</p></div></div></div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-b border-white/8 bg-blue-600 py-4 text-white">
        <div className="marquee flex w-max items-center gap-12 whitespace-nowrap font-black uppercase tracking-[.18em]">
          {[0,1].map((loop) => <div key={loop} className="flex items-center gap-12">{["Diseño web", "Landing pages", "WhatsApp", "SEO básico", "Responsive", "El Salvador"].map((item) => <span key={`${loop}-${item}`} className="flex items-center gap-12"><span>{item}</span><Sparkles className="size-5"/></span>)}</div>)}
        </div>
      </div>

      <section id="servicios" className="relative py-28 sm:py-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeIn><div className="mb-14 max-w-3xl"><p className="mb-4 text-sm font-black uppercase tracking-[.25em] text-blue-400">Servicios</p><h2 className="text-4xl font-black tracking-[-.04em] text-white sm:text-6xl">Todo lo necesario para destacar en internet.</h2><p className="mt-5 text-lg leading-8 text-zinc-400">Una página bonita no basta. Construyo una experiencia clara que presenta tu negocio, genera confianza y facilita el contacto.</p></div></FadeIn>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => { const Icon = service.icon; return <FadeIn key={service.title} delay={index * 70}><article className="group h-full rounded-[1.7rem] border border-white/8 bg-white/[0.035] p-7 transition duration-500 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.055]"><span className="mb-8 grid size-13 place-items-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white"><Icon /></span><h3 className="text-xl font-bold text-white">{service.title}</h3><p className="mt-3 leading-7 text-zinc-400">{service.text}</p></article></FadeIn>; })}
          </div>
        </div>
      </section>

      <section id="proyectos" className="border-y border-white/8 bg-white/[0.018] py-28 sm:py-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeIn><div className="mb-14 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"><div className="max-w-3xl"><p className="mb-4 text-sm font-black uppercase tracking-[.25em] text-blue-400">Proyectos demo</p><h2 className="text-4xl font-black tracking-[-.04em] text-white sm:text-6xl">Mira lo que puedo crear para tu negocio.</h2></div><p className="max-w-md leading-7 text-zinc-400">Ejemplos diseñados para diferentes sectores. Cada sitio puede adaptarse a tu marca, contenido y necesidades.</p></div></FadeIn>
          <div className="grid gap-6 lg:grid-cols-3">
            <FadeIn><ProjectPreview title="La Brasa" category="Restaurante" href="/demos/restaurante" theme="restaurant" /></FadeIn>
            <FadeIn delay={100}><ProjectPreview title="Norte Studio" category="Barbería" href="/demos/barberia" theme="barber" /></FadeIn>
            <FadeIn delay={200}><ProjectPreview title="Vitalis" category="Clínica" href="/demos/clinica" theme="clinic" /></FadeIn>
          </div>
        </div>
      </section>

      <section id="proceso" className="py-28 sm:py-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeIn><div className="mx-auto mb-16 max-w-3xl text-center"><p className="mb-4 text-sm font-black uppercase tracking-[.25em] text-blue-400">Proceso sencillo</p><h2 className="text-4xl font-black tracking-[-.04em] text-white sm:text-6xl">De la idea a una web publicada.</h2></div></FadeIn>
          <div className="relative grid gap-5 lg:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-9 hidden h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent lg:block" />
            {[
              ["01", Message, "Conocemos tu negocio", "Hablamos sobre tus clientes, servicios, estilo y objetivos."],
              ["02", Search, "Organizo la propuesta", "Definimos secciones, contenido, precio y fecha de entrega."],
              ["03", Code, "Diseño y desarrollo", "Construyo tu sitio y te muestro avances para recibir comentarios."],
              ["04", Globe, "Publicación y soporte", "Publicamos la web y te acompaño con los ajustes finales."],
            ].map(([num, Icon, title, text], i) => { const I = Icon as typeof Message; return <FadeIn key={String(title)} delay={i*100}><div className="relative rounded-[1.7rem] border border-white/8 bg-[#0c0f17] p-7"><div className="mb-8 flex items-center justify-between"><span className="grid size-14 place-items-center rounded-2xl bg-blue-600 text-white"><I /></span><span className="text-4xl font-black text-white/8">{String(num)}</span></div><h3 className="text-xl font-bold text-white">{String(title)}</h3><p className="mt-3 leading-7 text-zinc-400">{String(text)}</p></div></FadeIn>; })}
          </div>
        </div>
      </section>

      <section id="precios" className="border-y border-white/8 bg-blue-600/[.055] py-28 sm:py-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeIn><div className="mx-auto mb-14 max-w-3xl text-center"><p className="mb-4 text-sm font-black uppercase tracking-[.25em] text-blue-400">Precios de lanzamiento</p><h2 className="text-4xl font-black tracking-[-.04em] text-white sm:text-6xl">Una inversión clara, sin sorpresas.</h2><p className="mt-5 text-lg text-zinc-400">Precios iniciales para pequeños negocios. El dominio se cotiza aparte cuando sea necesario.</p></div></FadeIn>
          <div className="grid gap-5 lg:grid-cols-3">
            {plans.map((plan, index) => <FadeIn key={plan.name} delay={index*90}><article className={`relative h-full rounded-[2rem] border p-7 sm:p-8 ${plan.featured ? "border-blue-500 bg-blue-600 text-white shadow-[0_20px_80px_rgba(37,99,235,.2)]" : "border-white/10 bg-[#0c0f17] text-white"}`}>
              {plan.featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-1.5 text-xs font-black uppercase tracking-wider text-blue-700">Más elegido</span>}
              <p className={`text-sm font-bold uppercase tracking-[.2em] ${plan.featured ? "text-blue-100" : "text-blue-400"}`}>{plan.name}</p>
              <div className="mt-5 flex items-end gap-2"><span className="text-5xl font-black tracking-tight">{plan.price}</span><span className={`pb-1 text-sm ${plan.featured ? "text-blue-100" : "text-zinc-500"}`}>pago único</span></div>
              <p className={`mt-4 leading-7 ${plan.featured ? "text-blue-50" : "text-zinc-400"}`}>{plan.text}</p>
              <ul className="my-8 grid gap-3">{plan.features.map((feature) => <li key={feature} className="flex items-start gap-3 text-sm"><Check className={`mt-0.5 size-4 shrink-0 ${plan.featured ? "text-white" : "text-blue-400"}`}/><span>{feature}</span></li>)}</ul>
              <a href={whatsappUrl(`Hola Josué, me interesa el plan ${plan.name} de ${plan.price}.`)} target="_blank" rel="noreferrer" className={`flex w-full items-center justify-center rounded-xl px-5 py-3.5 font-bold transition hover:-translate-y-0.5 ${plan.featured ? "bg-white text-blue-700" : "bg-white/8 text-white hover:bg-white/12"}`}>{plan.cta}</a>
            </article></FadeIn>)}
          </div>
        </div>
      </section>

      <section className="py-28 sm:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr]">
          <FadeIn><div className="relative mx-auto aspect-square w-full max-w-md"><div className="absolute inset-0 rounded-[38%_62%_60%_40%/45%_35%_65%_55%] bg-blue-600"/><div className="absolute inset-7 rotate-6 rounded-[2.5rem] border border-white/20 bg-[#11141d] p-8 shadow-2xl"><div className="flex h-full flex-col justify-between"><span className="text-7xl font-black tracking-[-.08em] text-white">JD<span className="text-blue-400">.</span></span><div><p className="text-sm uppercase tracking-[.25em] text-blue-300">Desarrollo web</p><p className="mt-2 text-2xl font-bold text-white">Josué Córdova</p><p className="mt-1 text-zinc-400">El Salvador</p></div></div></div></div></FadeIn>
          <FadeIn delay={120}><div><p className="mb-4 text-sm font-black uppercase tracking-[.25em] text-blue-400">Sobre JosueDev</p><h2 className="text-4xl font-black tracking-[-.04em] text-white sm:text-6xl">Trabajo directo, atención cercana y resultados profesionales.</h2><p className="mt-6 text-lg leading-8 text-zinc-400">Soy Josué, desarrollador web en El Salvador. Mi objetivo es ayudar a pequeños negocios a dar una buena primera impresión en internet sin procesos complicados ni precios imposibles.</p><p className="mt-4 text-lg leading-8 text-zinc-400">Tú hablas directamente conmigo durante todo el proyecto: desde la idea y el diseño hasta la publicación y el soporte.</p><div className="mt-8 flex flex-wrap gap-3">{["Next.js", "TypeScript", "Diseño responsive", "SEO", "Vercel"].map((tag) => <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-300">{tag}</span>)}</div></div></FadeIn>
        </div>
      </section>

      <section id="contacto" className="relative border-t border-white/8 py-28 sm:py-36">
        <div className="absolute inset-x-0 bottom-0 h-96 bg-blue-600/10 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <FadeIn><div><p className="mb-4 text-sm font-black uppercase tracking-[.25em] text-blue-400">Hablemos</p><h2 className="text-4xl font-black tracking-[-.04em] text-white sm:text-6xl">¿Listo para mejorar la presencia de tu negocio?</h2><p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">Cuéntame qué necesitas. Te responderé con una propuesta clara, un precio definido y los siguientes pasos.</p><div className="mt-8 grid gap-3"><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-blue-500/40"><span className="grid size-11 place-items-center rounded-xl bg-emerald-500/10 text-emerald-400"><WhatsApp /></span><div><p className="text-xs text-zinc-500">WhatsApp</p><p className="font-bold text-white">Respuesta directa</p></div></a><a href={`mailto:${siteConfig.email}`} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-blue-500/40"><span className="grid size-11 place-items-center rounded-xl bg-blue-500/10 text-blue-400"><Message /></span><div><p className="text-xs text-zinc-500">Correo</p><p className="font-bold text-white">{siteConfig.email}</p></div></a></div></div></FadeIn>
          <FadeIn delay={120}><ContactForm /></FadeIn>
        </div>
      </section>

      <footer className="border-t border-white/8 py-9">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 text-center sm:px-8 md:flex-row md:text-left"><div><p className="font-black text-white">Josue<span className="text-blue-500">Dev</span></p><p className="mt-1 text-sm text-zinc-500">Páginas web para negocios que quieren crecer.</p></div><p className="text-sm text-zinc-600">© {new Date().getFullYear()} JosueDev. Hecho en El Salvador.</p></div>
      </footer>
    </main>
  );
}
