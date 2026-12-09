import type { TopItem } from '$lib/server/stats';

/** Same-origin URL for an artwork URL, so it can load anywhere and be sampled or exported. */
export function proxied(url: string | undefined | null): string {
    return url ? `/api/proxy-image?url=${encodeURIComponent(url)}` : '';
}

type PosterArt = Pick<TopItem, 'imageUrl' | 'tmdbImageUrl'>;

/** Best poster for a top item: the library's art, with TMDB as a fallback. */
export function posterUrl(item: PosterArt): string {
    return proxied(item.imageUrl || item.tmdbImageUrl);
}

/** Ordered, distinct sources for views that can retry a failed image. */
export function posterSources(item: PosterArt): string[] {
    const primary = posterUrl(item);
    if (!primary) return [];
    if (!item.imageUrl || !item.tmdbImageUrl || item.imageUrl === item.tmdbImageUrl) return [primary];
    return [primary, proxied(item.tmdbImageUrl)];
}
