import type { APIRoute } from "astro";
import rss from "@astrojs/rss";
import { SITE_TITLE, SITE_DESCRIPTION } from "../consts";
import { getAllPosts } from "../content/loadContent";

export const GET: APIRoute = async ({ site, url }) => {
    const posts = await getAllPosts();
    return rss({
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        site: site ?? url.origin,
        items: posts.map((post) => ({
            ...post.data,
            link: `/blog/${post.id}/`,
        })),
    });
};
