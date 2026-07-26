import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "JosueDev",
    short_name: "JosueDev",
    description: "Páginas web modernas para pequeños negocios.",
    start_url: "/",
    display: "standalone",
    background_color: "#07090f",
    theme_color: "#2563eb",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
