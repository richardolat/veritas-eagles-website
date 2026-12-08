// Fetches the latest posts from Richard Olatunde's Substack and returns them as JSON.
// Vercel caches the answer for 30 minutes, so new Substack posts show on the site automatically.
const FEED = "https://richardolatunde1.substack.com/feed";

function pick(xml, tag) {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
  if (!m) return "";
  return m[1].replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "").trim();
}

function decode(str) {
  return str
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&#8217;|&rsquo;/g, "'").replace(/&#8216;|&lsquo;/g, "'")
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/g, '"').replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function toText(html) {
  return decode(
    html
      .replace(/<(script|style|figure|figcaption)[\s\S]*?<\/\1>/gi, "")
      .replace(/<\/(p|h[1-6]|li|blockquote)>/gi, "\n\n")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, "")
  )
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n\s*(\n\s*)+/g, "\n\n")
    .trim();
}

export default async function handler(req, res) {
  try {
    const r = await fetch(FEED, { headers: { "User-Agent": "veritaseagles.org" } });
    if (!r.ok) throw new Error(`Feed returned ${r.status}`);
    const xml = await r.text();
    const items = (xml.match(/<item>[\s\S]*?<\/item>/g) || []).slice(0, 20).map((item) => {
      const link = pick(item, "link");
      const slug = link.split("/p/")[1]?.split(/[?#/]/)[0] || link;
      const enclosure = item.match(/<enclosure[^>]*url="([^"]+)"/i);
      const content = pick(item, "content:encoded");
      const text = toText(content);
      let excerpt = decode(pick(item, "description"));
      if (!excerpt || /^by\s/i.test(excerpt) || excerpt.length < 40) {
        const body = text.split("\n\n").map((t) => t.trim()).filter((t) => t.length > 60 && !/^by\s/i.test(t));
        excerpt = (body[0] || "").slice(0, 220).replace(/\s+\S*$/, "") + (body[0] && body[0].length > 220 ? "..." : "");
      }
      const firstImg = content.match(/<img[^>]*src="([^"]+)"/i);
      return {
        id: `substack-${slug}`,
        title: decode(pick(item, "title")),
        excerpt,
        link,
        imageUrl: enclosure ? enclosure[1] : firstImg ? firstImg[1] : "",
        author: decode(pick(item, "dc:creator")) || "Richard Olatunde",
        createdAt: new Date(pick(item, "pubDate")).toISOString(),
        content: text,
      };
    });
    res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=86400");
    res.status(200).json({ success: true, posts: items });
  } catch (err) {
    res.setHeader("Cache-Control", "s-maxage=300");
    res.status(200).json({ success: false, posts: [], error: String(err) });
  }
}
