import { useState, useEffect } from "react";
import {
  Calendar, User, ArrowRight, Search, BookOpen,
  Heart, MessageCircle, ExternalLink, PenLine, Rss,
} from "lucide-react";
import { BlogPostView } from "./BlogPostView";
import { seedBlogPosts } from "../utils/seedBlogPosts";
import { projectId, publicAnonKey } from "../utils/supabase/info";
import nafaTeamImage from "../../imports/NAFA_22.jpg";

const CATEGORIES = [
  "All",
  "Media Relations",
  "Digital & Social Media",
  "Political Communications",
  "Crisis Management",
  "Startup Advisory",
  "PR Insights",
  "Industry News",
  "Updates",
];

interface BlogPost {
  id: string;
  title: string;
  content: string;
  category: string;
  excerpt: string;
  imageUrl: string;
  images?: string[];
  author: string;
  createdAt: string;
  status: string;
}

interface BlogPageProps {
  initialPostId?: string | null;
  onPostSelect?: (postId: string | null) => void;
}

export function BlogPage({ initialPostId, onPostSelect }: BlogPageProps = {}) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPostId, setSelectedPostId] = useState<string | null>(initialPostId || null);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");
  const [substackPosts, setSubstackPosts] = useState<Array<{ title: string; link: string; date: string }>>([]);

  // Fetch latest Substack posts from RSS feed on every page load
  useEffect(() => {
    const FEED = "https://richardolatunde1.substack.com/feed";
    const PROXY = `https://api.allorigins.win/get?url=${encodeURIComponent(FEED)}`;
    fetch(PROXY)
      .then((r) => r.json())
      .then((data) => {
        const doc = new DOMParser().parseFromString(data.contents, "text/xml");
        const items = Array.from(doc.querySelectorAll("item")).slice(0, 6);
        setSubstackPosts(
          items.map((el) => ({
            title: el.querySelector("title")?.textContent?.trim() || "",
            link: el.querySelector("link")?.textContent?.trim() || "",
            date: el.querySelector("pubDate")?.textContent?.trim() || "",
          }))
        );
      })
      .catch(() => {}); // silently fall back to embed
  }, []);

  const API = `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c`;

  useEffect(() => {
    loadBlogPosts();
    if (initialPostId) setSelectedPostId(initialPostId);
  }, [initialPostId]);

  const loadBlogPosts = async () => {
    setLoadingPosts(true);
    try {
      seedBlogPosts();
      const lsPostsA: BlogPost[] = JSON.parse(localStorage.getItem("blogPosts") || "[]");
      const lsPostsB: BlogPost[] = JSON.parse(localStorage.getItem("blog_posts") || "[]");
      const lsById: Record<string, BlogPost> = {};
      [...lsPostsA, ...lsPostsB].forEach((p) => { if (p?.id) lsById[p.id] = p; });

      let serverPosts: BlogPost[] = [];
      try {
        const res = await fetch(`${API}/blog/posts`, {
          headers: { Authorization: `Bearer ${publicAnonKey}` },
          signal: AbortSignal.timeout(8000),
        });
        const data = await res.json();
        if (data.success) serverPosts = data.posts || [];
      } catch (err) {
        console.warn("Server unreachable, showing local posts:", err);
      }

      serverPosts.forEach((p) => { if (p?.id) lsById[p.id] = p; });
      const merged = Object.values(lsById).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setBlogPosts(merged);
    } catch (err) {
      console.error("Error loading blog posts:", err);
    } finally {
      setLoadingPosts(false);
    }
  };

  const getPostStats = (postId: string) => {
    const likes = JSON.parse(localStorage.getItem("blogLikes") || "{}");
    const comments = JSON.parse(localStorage.getItem("blogComments") || "[]");
    return {
      likes: likes[postId]?.count || 0,
      comments: (comments as any[]).filter((c) => c.postId === postId).length,
    };
  };

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch && post.status === "published";
  });

  const handleNewsletterSubscribe = () => {
    if (!newsletterEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      setNewsletterMessage("Please enter a valid email address.");
      return;
    }
    const subscribers: string[] = JSON.parse(localStorage.getItem("newsletterSubscribers") || "[]");
    if (!subscribers.includes(newsletterEmail)) {
      subscribers.push(newsletterEmail);
      localStorage.setItem("newsletterSubscribers", JSON.stringify(subscribers));
    }
    setNewsletterMessage("Thank you — you're subscribed!");
    setNewsletterEmail("");
    setTimeout(() => setNewsletterMessage(""), 4000);
  };

  const openPost = (id: string) => {
    setSelectedPostId(id);
    onPostSelect?.(id);
  };

  // Single-post view
  if (selectedPostId) {
    return (
      <BlogPostView
        postId={selectedPostId}
        onBack={() => {
          setSelectedPostId(null);
          onPostSelect?.(null);
        }}
      />
    );
  }

  return (
    <div className="bg-[#F8F6F1]">

      {/* ── Hero ── */}
      <section className="bg-[#0B2A4A] text-white py-20 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#C99A2E]" />
        <div
          className="absolute inset-0 opacity-5 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518655048521-f130df041f66?w=1920&q=40')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.3em] uppercase mb-5">
            Veritas-Eagles Communications
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Insight Hub
          </h1>
          <p className="text-[#8FA3B8] text-lg max-w-2xl mb-8">
            Strategic insights, editorial commentary, and thought leadership from Nigeria's PR frontlines.
          </p>
          {/* Search bar in hero */}
          <div className="relative max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8FA3B8] w-4 h-4 pointer-events-none" />
            <input
              type="text"
              placeholder="Search articles…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-[#8FA3B8] focus:outline-none focus:border-[#C99A2E] text-sm rounded-sm transition-colors"
            />
          </div>
        </div>
      </section>

      {/* ── Category filter bar ── */}
      <div className="bg-white border-b border-[#EDE9E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-3 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 text-[11px] font-semibold tracking-wide rounded-sm transition-all flex-shrink-0 ${
                  selectedCategory === cat
                    ? "bg-[#0B2A4A] text-white"
                    : "text-[#5A6B7A] hover:bg-[#F8F6F1] hover:text-[#0B2A4A] border border-transparent hover:border-[#EDE9E0]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid lg:grid-cols-3 gap-12">

          {/* ──────────── Article feed (2 / 3) ──────────── */}
          <main className="lg:col-span-2">

            {/* Feed header */}
            <div className="flex items-end justify-between mb-8 pb-4 border-b border-[#EDE9E0]">
              <div>
                <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-1">
                  VECS Thought Leadership
                </p>
                <h2 className="text-[#0B2A4A] font-bold text-2xl leading-tight">Editorial & Insights</h2>
              </div>
              {!loadingPosts && filteredPosts.length > 0 && (
                <span className="text-[#5A6B7A] text-sm pb-0.5">
                  {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
                </span>
              )}
            </div>

            {/* Loading skeleton */}
            {loadingPosts && (
              <div className="space-y-5">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white border border-[#EDE9E0] h-44 animate-pulse rounded-sm" />
                ))}
              </div>
            )}

            {/* Empty state */}
            {!loadingPosts && filteredPosts.length === 0 && (
              <div className="text-center py-20 bg-white border border-[#EDE9E0]">
                <BookOpen className="w-12 h-12 mx-auto mb-4 text-[#EDE9E0]" />
                <p className="text-[#0B2A4A] font-bold mb-1">No articles found</p>
                <p className="text-[#5A6B7A] text-sm">Try a different category or clear your search.</p>
              </div>
            )}

            {/* Article list */}
            {!loadingPosts && filteredPosts.length > 0 && (
              <div className="space-y-5">
                {filteredPosts.map((post, index) => {
                  const stats = getPostStats(post.id);
                  const date = new Date(post.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  });
                  const isFeatured = index === 0;

                  return (
                    <article
                      key={post.id}
                      onClick={() => openPost(post.id)}
                      className="bg-white border border-[#EDE9E0] overflow-hidden cursor-pointer hover:border-[#C99A2E] hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row"
                    >
                      {/* Cover image */}
                      <div className={`relative flex-shrink-0 overflow-hidden ${isFeatured ? "sm:w-72 h-52 sm:h-auto" : "sm:w-48 h-40 sm:h-auto"}`}>
                        <img
                          src={post.imageUrl}
                          alt={post.title}
                          loading={index === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                        {isFeatured && (
                          <span className="absolute top-3 left-3 bg-[#C99A2E] text-[#071828] text-[9px] font-bold px-2 py-0.5 tracking-widest uppercase">
                            Featured
                          </span>
                        )}
                        {/* Category overlay on image */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#071828]/60 to-transparent px-3 py-2">
                          <span className="text-white text-[9px] font-semibold tracking-wide uppercase">
                            {post.category}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex flex-col justify-between p-5 flex-1 min-w-0">
                        <div>
                          <div className="flex items-center gap-2 text-[#5A6B7A] text-xs mb-3">
                            <Calendar className="w-3 h-3 flex-shrink-0" />
                            <span>{date}</span>
                            <span className="text-[#EDE9E0]">·</span>
                            <User className="w-3 h-3 flex-shrink-0" />
                            <span className="truncate">{post.author}</span>
                          </div>
                          <h3 className={`text-[#0D1B2A] font-bold leading-snug mb-2 ${isFeatured ? "text-xl" : "text-base"}`}>
                            {post.title}
                          </h3>
                          <p className="text-[#5A6B7A] text-sm leading-relaxed line-clamp-2">
                            {post.excerpt}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#EDE9E0]">
                          <div className="flex items-center gap-4 text-xs text-[#5A6B7A]">
                            <span className="flex items-center gap-1">
                              <Heart className="w-3 h-3" /> {stats.likes}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="w-3 h-3" /> {stats.comments}
                            </span>
                          </div>
                          <span className="text-[#C99A2E] text-xs font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                            Read <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* ── Newsletter signup (below feed) ── */}
            <div className="mt-10 bg-[#0B2A4A] p-8">
              <div className="flex items-center gap-2 mb-3">
                <Rss className="w-4 h-4 text-[#C99A2E]" />
                <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase">
                  Stay Informed
                </p>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Subscribe to the VECS Newsletter</h3>
              <p className="text-[#8FA3B8] text-sm mb-5">
                Receive the latest PR insights, case studies, and strategic commentary — directly to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  id="newsletter-email"
                  name="newsletter-email"
                  placeholder="Your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") handleNewsletterSubscribe(); }}
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-[#8FA3B8] focus:outline-none focus:border-[#C99A2E] text-sm rounded-sm"
                />
                <button
                  onClick={handleNewsletterSubscribe}
                  className="px-6 py-3 bg-[#C99A2E] text-[#071828] text-sm font-bold hover:bg-[#E8D5A0] transition-colors rounded-sm whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
              {newsletterMessage && (
                <p className={`text-sm mt-3 font-medium ${newsletterMessage.includes("Thank") ? "text-[#C99A2E]" : "text-red-400"}`}>
                  {newsletterMessage}
                </p>
              )}
            </div>
          </main>

          {/* ──────────── Sidebar (1 / 3) ──────────── */}
          <aside className="lg:col-span-1 space-y-8">

            {/* ── Richard's Personal Writing / Substack ── */}
            <div className="border-2 border-[#C99A2E] bg-white overflow-hidden">
              {/* Dark header — signals this is a distinct section */}
              <div className="bg-[#071828] px-5 py-4 border-b-2 border-[#C99A2E]">
                <div className="flex items-center gap-2 mb-1.5">
                  <PenLine className="w-4 h-4 text-[#C99A2E]" />
                  <p className="text-[#C99A2E] text-[9px] font-bold tracking-[0.3em] uppercase">
                    Richard's Personal Writing
                  </p>
                </div>
                <h3 className="text-white font-bold text-lg leading-snug">
                  From Richard's Substack
                </h3>
              </div>

              {/* Disclaimer */}
              <div className="px-5 py-4 bg-[#FFF9EE] border-b border-[#EDE9E0]">
                <p className="text-[#5A6B7A] text-[11px] leading-relaxed">
                  The essays below are <strong className="text-[#0B2A4A]">Richard Olatunde's personal voice</strong> — individual commentary and reflection, published independently from VECS's institutional editorial content above.
                </p>
              </div>

              {/* Latest posts — live from RSS, refreshed every page load */}
              {substackPosts.length > 0 ? (
                <ul className="divide-y divide-[#EDE9E0]">
                  {substackPosts.map((post, i) => (
                    <li key={i}>
                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-3 px-5 py-4 hover:bg-[#FFF9EE] transition-colors group"
                      >
                        <Rss className="w-3.5 h-3.5 text-[#C99A2E] mt-0.5 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[#0B2A4A] text-[13px] font-semibold leading-snug group-hover:text-[#C99A2E] transition-colors line-clamp-2">
                            {post.title}
                          </p>
                          {post.date && (
                            <p className="text-[#9AA8B4] text-[10px] mt-1">
                              {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                            </p>
                          )}
                        </div>
                        <ExternalLink className="w-3 h-3 text-[#C99A2E] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                /* Fallback: subscribe embed when RSS hasn't loaded */
                <div className="bg-white">
                  <iframe
                    src="https://richardolatunde1.substack.com/embed"
                    width="100%"
                    height="240"
                    style={{ border: "none", background: "white", display: "block", maxWidth: "100%" }}
                    frameBorder={0}
                    scrolling="no"
                    title="Richard Olatunde — Personal Writing on Substack"
                  />
                </div>
              )}

              {/* Footer link */}
              <div className="px-5 py-3 bg-[#F8F6F1] border-t border-[#EDE9E0]">
                <a
                  href="https://richardolatunde1.substack.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#0B2A4A] text-xs font-semibold hover:text-[#C99A2E] transition-colors"
                >
                  Open Substack <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* ── About the Hub ── */}
            <div className="bg-white border border-[#EDE9E0] p-6">
              <div className="w-8 h-[2px] bg-[#C99A2E] mb-4" />
              <h3 className="text-[#0B2A4A] font-bold text-base mb-3">About the Insight Hub</h3>
              <p className="text-[#5A6B7A] text-sm leading-relaxed mb-3">
                The Insight Hub is VECS's institutional editorial channel — publishing research, case studies, and strategic analysis across PR, media relations, political communications, and reputation management.
              </p>
              <p className="text-[#5A6B7A] text-sm leading-relaxed">
                Articles here represent the firm's collective expertise and editorial voice.
              </p>
            </div>

            {/* ── Client Spotlight ── */}
            <div
              className="bg-[#0B2A4A] overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => openPost("post-ncu-matriculation")}
            >
              <img
                src={nafaTeamImage}
                alt="NAFA team"
                loading="lazy"
                decoding="async"
                className="w-full h-40 object-cover opacity-75"
              />
              <div className="p-5">
                <p className="text-[#C99A2E] text-[9px] font-bold tracking-[0.25em] uppercase mb-2">
                  Client Spotlight
                </p>
                <h4 className="text-white font-bold text-base mb-2 leading-snug">
                  Nigerian America Flag Football — Brand & Media Campaign
                </h4>
                <p className="text-[#8FA3B8] text-xs leading-relaxed mb-3">
                  Strategic communications, brand positioning, and media relations for NAFA across print, broadcast, and digital platforms.
                </p>
                <span className="text-[#C99A2E] text-xs font-semibold flex items-center gap-1">
                  Read the story <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* ── Explore by Category ── */}
            <div className="bg-white border border-[#EDE9E0] p-6">
              <div className="w-8 h-[2px] bg-[#C99A2E] mb-4" />
              <h3 className="text-[#0B2A4A] font-bold text-base mb-4">Browse by Topic</h3>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-[10px] font-semibold px-3 py-1.5 rounded-sm border transition-all ${
                      selectedCategory === cat
                        ? "bg-[#0B2A4A] text-white border-[#0B2A4A]"
                        : "text-[#5A6B7A] border-[#EDE9E0] hover:border-[#C99A2E] hover:text-[#0B2A4A]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
}
