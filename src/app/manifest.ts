import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Amigos del Mas · Demostración local",
    short_name: "Amigos del Mas",
    description:
      "Un espacio para conocer, compartir y colaborar en la vida del Mas de Borràs.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf7ef",
    theme_color: "#566b45",
    lang: "es",
  };
}
