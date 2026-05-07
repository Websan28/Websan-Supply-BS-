import type { MetadataRoute } from "next";

import { companyInfo, siteUrl } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: companyInfo.name,
    short_name: companyInfo.shortName,
    description:
      "Bisnis Supply membantu kebutuhan usaha dengan respon cepat, order fleksibel, dan support supply rutin.",
    start_url: siteUrl,
    display: "standalone",
    background_color: "#f7f9fb",
    theme_color: "#12324a",
    icons: [
      {
        src: "/icon.svg",
        sizes: "64x64",
        type: "image/svg+xml",
      },
    ],
  };
}
