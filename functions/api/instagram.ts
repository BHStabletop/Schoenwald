export interface Env {
  IG_ACCESS_TOKEN: string;
  IG_BUSINESS_ID: string;
  // Optional override: only posts whose caption contains this hashtag are returned
  // (default: MySchoenwaldMoment).
  IG_HASHTAG?: string;
}

interface InstagramMedia {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
  like_count?: number;
  comments_count?: number;
}

export const onRequestGet: PagesFunction<Env> = ({ env, request }) => getFeed(env, request);

export async function getFeed(env: Env, request: Request): Promise<Response> {
  const cache = caches.default;
  const cacheKey = new Request(request.url, request);

  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  if (!env.IG_ACCESS_TOKEN || !env.IG_BUSINESS_ID) {
    const source = new URL("https://schoenwald.pages.dev/api/instagram");
    if (new URL(request.url).hostname !== source.hostname) {
      try {
        const upstream = await fetch(source.href);
        if (upstream.ok) {
          const feed = await upstream.json<{ hashtag?: string; posts?: unknown[] }>();
          if (feed.hashtag?.replace(/ö/g, "oe") === "myschoenwaldmoment" && Array.isArray(feed.posts)) {
            const response = jsonResponse({ hashtag: feed.hashtag, posts: feed.posts }, 200, {
              "cache-control": "public, max-age=900",
            });
            await cache.put(cacheKey, response.clone());
            return response;
          }
        }
      } catch {
        // The linked selection remains visible while the public feed is unavailable.
      }
    }
    return jsonResponse({ posts: [], configured: false }, 200, { "cache-control": "no-store" });
  }

  // Only show posts tagged with this hashtag (case-insensitive).
  const hashtag = (env.IG_HASHTAG || "MySchönwaldMoment").replace(/^#/, "").toLowerCase();
  const normalizedTag = "#" + hashtag.replace(/ö/g, "oe");

  // Fetch the linked account's own media directly. The IG_BUSINESS_ID account is
  // owned by us (connected via its Facebook Page), so instagram_basic is enough —
  // no business_discovery (that is only for other people's public accounts and
  // needs a separate, approved app permission).
  const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,like_count,comments_count";
  // The account posts for several brands, so hashtag posts can be far back in the
  // timeline. Follow the API's paging links to scan the newest MAX_PAGES × 100 posts.
  const MAX_PAGES = 4;
  let nextUrl: string | undefined =
    `https://graph.facebook.com/v21.0/${env.IG_BUSINESS_ID}/media` +
    `?fields=${encodeURIComponent(fields)}&limit=100&access_token=${encodeURIComponent(env.IG_ACCESS_TOKEN)}`;

  const allMedia: InstagramMedia[] = [];
  for (let page = 0; page < MAX_PAGES && nextUrl; page++) {
    let upstream: Response;
    try {
      upstream = await fetch(nextUrl);
    } catch {
      if (page === 0) return jsonResponse({ error: "upstream_unreachable", posts: [] }, 502);
      break;
    }

    if (!upstream.ok) {
      if (page === 0) return jsonResponse({ error: "upstream_error", posts: [] }, 502);
      break;
    }

    const data: any = await upstream.json();
    allMedia.push(...(data?.data ?? []));
    nextUrl = data?.paging?.next;
  }

  const filtered = hashtag
    ? allMedia.filter(
        (m) => typeof m.caption === "string" && m.caption.toLowerCase().replace(/ö/g, "oe").includes(normalizedTag),
      )
    : allMedia;

  const posts = filtered.map((m) => ({
    id: m.id,
    caption: m.caption ?? "",
    mediaType: m.media_type,
    mediaUrl: m.media_type === "VIDEO" ? m.thumbnail_url ?? m.media_url : m.media_url,
    permalink: m.permalink,
    timestamp: m.timestamp,
    likeCount: m.like_count ?? null,
    commentsCount: m.comments_count ?? null,
  }));

  const response = jsonResponse({ posts, hashtag }, 200, {
    "cache-control": "public, max-age=900",
  });

  await cache.put(cacheKey, response.clone());
  return response;
}

function jsonResponse(body: unknown, status: number, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", ...extraHeaders },
  });
}
