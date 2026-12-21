import { getCollection, type CollectionEntry } from "astro:content";

export async function getProjects() {
    return (await getCollection("projects")).sort(
        (a, b) =>
            (b.data.endYear ?? b.data.year) - (a.data.endYear ?? a.data.year) ||
            a.data.title.localeCompare(b.data.title),
    );
}

export function projectPeriod({ year, endYear }: CollectionEntry<"projects">["data"]) {
    return endYear && endYear !== year ? `${year}–${endYear}` : String(year);
}
