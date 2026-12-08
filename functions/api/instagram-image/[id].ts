import { getFeed, type Env } from "../instagram";

export const onRequestGet: PagesFunction<Env> = async ({ params, request, env, waitUntil }) => {
  const { id } = params;
  const failure = (status: number, message: string) => new Response(message, {
    status, headers: { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" },
  });
  if (typeof id !== "string" || !/^\d{10,24}$/.test(id)) return failure(404, "Unknown post");

  const key = new Request(new URL(`/api/instagram-image/${id}`, request.url));
  const cached = await caches.default.match(key);
  if (cached) return cached;
  const feed = await getFeed(env, new Request(new URL("/api/instagram", request.url)));
  if (!feed.ok) return failure(503, "Feed unavailable");
  const { posts } = await feed.json<{ posts: { id: string; mediaUrl?: string }[] }>();
  const mediaUrl = posts.find(post => post.id === id)?.mediaUrl;
  if (!mediaUrl) return failure(404, "Image not in feed");

  try {
    const url = new URL(mediaUrl);
    if (url.protocol !== "https:" || !/\.(?:cdninstagram\.com|fbcdn\.net)$/.test(url.hostname)) return failure(502, "Unsupported image source");
    const image = await fetch(url.href, { redirect: "manual", headers: { Accept: "image/jpeg, image/webp, image/png, image/avif" } });
    const type = image.headers.get("Content-Type")?.split(";")[0] ?? "";
    if (!image.ok) return failure(502, "Image provider returned " + image.status);
    if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(type)) return failure(502, "Unsupported image format");
    const response = new Response(image.body, { headers: {
      "Content-Type": type, "Cache-Control": "public, max-age=86400", "X-Robots-Tag": "noindex",
    } });
    waitUntil(caches.default.put(key, response.clone()));
    return response;
  } catch {
    return failure(502, "Image provider unavailable");
  }
};
