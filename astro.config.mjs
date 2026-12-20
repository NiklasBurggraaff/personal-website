import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import svelte from "@astrojs/svelte";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
    site: "https://niklas-burggraaff.vercel.app/",
    integrations: [mdx(), sitemap(), svelte(), icon()],
    compressHTML: true,
    vite: { plugins: [tailwindcss()] },
    image: {
        remotePatterns: [{ protocol: "https" }],
    },
});
