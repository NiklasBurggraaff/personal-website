import { getCollection, type CollectionEntry } from "astro:content";

function getPublishedPosts<T extends "blog" | "series">(collection: T) {
    return getCollection(collection, ({ data }) => data.published);
}

export function getSeriesId(entry: CollectionEntry<"series">) {
    return entry.id.split("/").slice(0, -1).join("/");
}

export async function getSeriesEntries(seriesId: string) {
    const series = await getCollection("series", (entry) =>
        entry.data.published && getSeriesId(entry) === seriesId
    );

    return series
        .flatMap(({ id, data }) => data.main ? [] : [{ id, data }])
        .sort((a, b) => a.data.index - b.data.index);
}

export async function getMainPosts() {
    const [blog, series] = await Promise.all([
        getPublishedPosts("blog"),
        getPublishedPosts("series"),
    ]);

    return [...blog, ...series.filter(({ data }) => data.main)];
}

export async function getAllPosts() {
    const [blog, series] = await Promise.all([
        getPublishedPosts("blog"),
        getPublishedPosts("series"),
    ]);

    return [...blog, ...series];
}
