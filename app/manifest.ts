import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Knack: AI fluency for your actual job",
    short_name: "Knack",
    description:
      "Learn AI by doing, with lessons and missions built for your industry and your level.",
    start_url: "/learn",
    display: "standalone",
    background_color: "#f1efe9",
    theme_color: "#f1efe9",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
