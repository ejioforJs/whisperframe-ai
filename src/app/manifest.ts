import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Whisperframe AI",
    short_name: "Whisperframe",
    description:
      "An AI launch rehearsal studio for pressure-testing product announcements before they go live.",
    start_url: "/",
    display: "standalone",
    background_color: "#081319",
    theme_color: "#081319",
    icons: [
      {
        src: "/whisperframe-mark.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
