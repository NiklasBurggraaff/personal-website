import { defineConfig, fontProviders } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import svelte from "@astrojs/svelte";

import icon from "astro-icon";
import cvPDF from "./scripts/cv-pdf.mjs";

// https://astro.build/config
export default defineConfig({
    site: "https://niklas-burggraaff.vercel.app/",
    integrations: [mdx(), sitemap(), svelte(), icon(), cvPDF],
    compressHTML: true,
    vite: { plugins: [tailwindcss()] },
    fonts: [
        {
            name: "Atkinson Hyperlegible",
            cssVariable: "--font-atkinson-hyperlegible",
            provider: fontProviders.google(),
            weights: [400, 700],
            styles: ["normal", "italic"],
            subsets: ["latin", "latin-ext"],
            fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
        },
        {
            name: "JetBrains Mono",
            cssVariable: "--font-jetbrains-mono",
            provider: fontProviders.google(),
            weights: [500],
            styles: ["normal"],
            subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext", "greek", "vietnamese"],
            fallbacks: ["ui-monospace", "monospace"],
        },
    ],
    image: {
        remotePatterns: [{ protocol: "https" }],
    },
});
