export const siteConfig = {
  name: "JosueDev",
  owner: "Josué Córdova",
  title: "JosueDev | Páginas web para negocios",
  description:
    "Diseño y desarrollo páginas web modernas, rápidas y adaptadas a celulares para pequeños negocios en El Salvador.",
  location: "El Salvador",
  email: "tu-correo@gmail.com",
  whatsapp: "50300000000",
  whatsappMessage:
    "Hola Josué, vi tu portafolio y quiero cotizar una página web para mi negocio.",
  url: "https://josuedev.vercel.app",
};

export function whatsappUrl(message = siteConfig.whatsappMessage) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}
