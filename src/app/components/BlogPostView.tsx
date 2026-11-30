import { useState, useEffect } from "react";
import { Calendar, User, Heart, MessageCircle, Share2, ArrowLeft, Send, Linkedin, Facebook, Mail, Link2, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";
import { XIcon } from "./ui/x-icon";
import { WhatsAppIcon } from "./ui/whatsapp-icon";
import { projectId, publicAnonKey } from '../utils/supabase/info';
import richardPhoto from "../../imports/official_pix.jpeg";
import arinolaPhoto from "../../imports/Arin_pix.jpeg";
import vecsLogo from "../../imports/veritas_logo_p.jpeg";

// Fallback images for posts with no cover photo
const headlineImage = richardPhoto;
const grassrootsImage = arinolaPhoto;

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
}

interface Comment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  userEmail: string;
  comment: string;
  createdAt: string;
}

interface BlogPostViewProps {
  postId: string;
  onBack: () => void;
}

export function BlogPostView({ postId, onBack }: BlogPostViewProps) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [likes, setLikes] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState("");
  const [commenterName, setCommenterName] = useState("");
  const [commenterEmail, setCommenterEmail] = useState("");
  const [commentSubmitted, setCommentSubmitted] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  
  useEffect(() => {
    loadPost();
    loadLikes();
    loadComments();
  }, [postId]);

  const API = `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c`;

  const loadPost = async () => {
    // 1. Try server first
    try {
      const res = await fetch(`${API}/blog/posts/${postId}`, {
        headers: { Authorization: `Bearer ${publicAnonKey}` },
        signal: AbortSignal.timeout(6000),
      });
      const data = await res.json();
      if (data.success && data.post) {
        setPost(data.post);
        return;
      }
    } catch { /* fall through to localStorage */ }

    // 2. Fallback: check both localStorage keys
    const postsA: BlogPost[] = JSON.parse(localStorage.getItem("blogPosts") || "[]");
    const postsB: BlogPost[] = JSON.parse(localStorage.getItem("blog_posts") || "[]");
    const all = [...postsA, ...postsB];
    const found = all.find((p: BlogPost) => p.id === postId);
    setPost(found || null);
  };

  const loadLikes = () => {
    const allLikes = JSON.parse(localStorage.getItem("blogLikes") || "{}");
    const postLikes = allLikes[postId] || { count: 0, users: [] };
    setLikes(postLikes.count);
    
    const userId = localStorage.getItem("currentUserId");
    if (userId) {
      setHasLiked(postLikes.users.includes(userId));
    }
  };

  const loadComments = () => {
    const allComments = JSON.parse(localStorage.getItem("blogComments") || "[]");
    const postComments = allComments.filter((c: Comment) => c.postId === postId);
    setComments(postComments);
  };

  const handleLike = () => {
    const allLikes = JSON.parse(localStorage.getItem("blogLikes") || "{}");
    const postLikes = allLikes[postId] || { count: 0, users: [] };
    
    const userId = localStorage.getItem("currentUserId") || `guest-${Date.now()}`;
    
    if (hasLiked) {
      // Unlike
      postLikes.count = Math.max(0, postLikes.count - 1);
      postLikes.users = postLikes.users.filter((id: string) => id !== userId);
      setHasLiked(false);
    } else {
      // Like
      postLikes.count += 1;
      postLikes.users.push(userId);
      setHasLiked(true);
    }
    
    allLikes[postId] = postLikes;
    localStorage.setItem("blogLikes", JSON.stringify(allLikes));
    setLikes(postLikes.count);
  };

  const handleComment = () => {
    if (!commenterName.trim() || !commentText.trim()) return;

    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      postId,
      userId: `guest-${Date.now()}`,
      userName: commenterName.trim(),
      userEmail: commenterEmail.trim(),
      comment: commentText.trim(),
      createdAt: new Date().toISOString(),
    };

    const allComments = JSON.parse(localStorage.getItem("blogComments") || "[]");
    allComments.push(newComment);
    localStorage.setItem("blogComments", JSON.stringify(allComments));

    setComments([...comments, newComment]);
    setCommentText("");
    setCommenterName("");
    setCommenterEmail("");
    setCommentSubmitted(true);
    setTimeout(() => setCommentSubmitted(false), 3000);
  };

  // Build the canonical shareable URL for this post.
  // Uses hash-based routing so it works on any host (Figma Make preview,
  // production, etc.) without server-side SPA rewrite rules.
  const getShareUrl = () => {
    return `${window.location.origin}${window.location.pathname}#blog/${postId}`;
  };

  // Alias kept for clarity — both now return the same hash-based URL
  const getDeepLinkUrl = () => getShareUrl();

  const sharePost = async () => {
    const url = getDeepLinkUrl();
    if (navigator.share) {
      try {
        await navigator.share({ title: post?.title, text: post?.excerpt, url });
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          copyToClipboard(url);
        }
      }
    } else {
      setShowShareMenu(!showShareMenu);
    }
  };

  const copyToClipboard = (text: string) => {
    const write = () => {
      navigator.clipboard.writeText(text)
        .then(() => { setLinkCopied(true); setTimeout(() => setLinkCopied(false), 2500); })
        .catch(() => fallbackCopy(text));
    };
    if (navigator.clipboard) { write(); } else { fallbackCopy(text); }
  };

  const fallbackCopy = (text: string) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-999999px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); setLinkCopied(true); setTimeout(() => setLinkCopied(false), 2500); } catch {}
    document.body.removeChild(ta);
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center">
        <p className="text-xl text-gray-600">Post not found</p>
      </div>
    );
  }

  const shareUrl = getShareUrl();
  const deepLink = getDeepLinkUrl();
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(post?.title || "");
  const encodedExcerpt = encodeURIComponent(post?.excerpt || "");

  return (
    <div className="min-h-screen bg-[#F8F6F1]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#0B2A4A] via-[#163D5B] to-[#0B2A4A] text-white py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button
            onClick={onBack}
            variant="ghost"
            className="text-white hover:bg-white/10 mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Button>
        </div>
      </div>

      {/* Post Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Featured Image(s) - Special handling for NCU post */}
          {post.id === "post-ncu-matriculation" && post.images && post.images.length >= 4 ? (
            <>
              {/* Image 1: Top image before headline */}
              <img
                src={post.images[0]}
                alt={`${post.title} - Image 1`}
                className="w-full h-auto object-cover"
              />
            </>
          ) : post.images && post.images.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {post.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${post.title} - Image ${index + 1}`}
                  className="w-full h-auto object-cover"
                />
              ))}
            </div>
          ) : (
            <img
              src={post.id === "post-grassroots-loyalists" ? grassrootsImage : (post.imageUrl || headlineImage)}
              alt={post.title}
              className="w-full h-96 object-cover"
            />
          )}

          {/* Post Header */}
          <div className="p-8">
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
              <span className="bg-[#0B2A4A] text-white px-3 py-1 rounded-full text-xs font-semibold">
                {post.category}
              </span>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{new Date(post.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
              </div>
              <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                <span>{post.author}</span>
              </div>
            </div>

            <h1 className="text-4xl font-bold text-[#0B2A4A] mb-6">{post.title}</h1>

            {/* Engagement Bar */}
            <div className="flex items-center gap-6 py-4 border-y border-gray-200 mb-8">
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 transition-colors ${
                  hasLiked ? "text-red-500" : "text-gray-600 hover:text-red-500"
                }`}
              >
                <Heart className={`h-5 w-5 ${hasLiked ? "fill-current" : ""}`} />
                <span className="font-medium">{likes}</span>
              </button>
              <div className="flex items-center gap-2 text-gray-600">
                <MessageCircle className="h-5 w-5" />
                <span className="font-medium">{comments.length}</span>
              </div>

              {/* Share button + dropdown */}
              <div className="relative ml-auto">
                <button
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="flex items-center gap-2 text-gray-600 hover:text-[#0B2A4A] transition-colors"
                >
                  <Share2 className="h-5 w-5" />
                  <span className="font-medium">Share</span>
                </button>

                {showShareMenu && (
                  <div className="absolute right-0 top-10 z-50 w-64 md:w-72 max-w-[calc(100vw-2rem)] bg-white rounded-xl shadow-2xl border border-gray-100 p-4">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Share this article</p>

                    {/* Copy link */}
                    <button
                      onClick={() => { copyToClipboard(deepLink); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors text-left mb-1"
                    >
                      {linkCopied ? <Check className="h-4 w-4 text-green-500" /> : <Link2 className="h-4 w-4 text-gray-500" />}
                      <span className="text-sm font-medium text-gray-700">
                        {linkCopied ? "Link copied!" : "Copy link"}
                      </span>
                    </button>

                    <div className="h-px bg-gray-100 my-2" />

                    {/* Twitter/X */}
                    <a
                      href={`https://x.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <XIcon className="h-4 w-4 text-gray-800" />
                      <span className="text-sm font-medium text-gray-700">Share on X (Twitter)</span>
                    </a>

                    {/* LinkedIn */}
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Linkedin className="h-4 w-4 text-[#0077B5]" />
                      <span className="text-sm font-medium text-gray-700">Share on LinkedIn</span>
                    </a>

                    {/* Facebook */}
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Facebook className="h-4 w-4 text-[#1877F2]" />
                      <span className="text-sm font-medium text-gray-700">Share on Facebook</span>
                    </a>

                    {/* WhatsApp */}
                    <a
                      href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                      <span className="text-sm font-medium text-gray-700">Share on WhatsApp</span>
                    </a>

                    {/* Email */}
                    <a
                      href={`mailto:?subject=${encodedTitle}&body=${encodedExcerpt}%0A%0ARead more: ${encodedUrl}`}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Mail className="h-4 w-4 text-gray-500" />
                      <span className="text-sm font-medium text-gray-700">Share via Email</span>
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Post Content */}
            <div className="prose prose-lg max-w-none">
              {post.id === "post-ncu-matriculation" && post.images && post.images.length >= 4 ? (
                <>
                  {/* NCU Post with images interspersed */}
                  {(() => {
                    const paragraphs = post.content.split('\n\n').filter(p => p.trim());
                    const elements = [];
                    
                    // First 2 paragraphs
                    for (let i = 0; i < Math.min(2, paragraphs.length); i++) {
                      elements.push(
                        <p key={`p-${i}`} className="mb-6 text-gray-700 leading-relaxed text-lg">
                          {paragraphs[i]}
                        </p>
                      );
                    }
                    
                    // Image 2
                    if (paragraphs.length > 2) {
                      elements.push(
                        <img
                          key="img-2"
                          src={post.images[1]}
                          alt={`${post.title} - Image 2`}
                          className="w-full h-auto object-cover my-8 rounded-lg"
                        />
                      );
                    }
                    
                    // Next 2 paragraphs (3-4)
                    for (let i = 2; i < Math.min(4, paragraphs.length); i++) {
                      elements.push(
                        <p key={`p-${i}`} className="mb-6 text-gray-700 leading-relaxed text-lg">
                          {paragraphs[i]}
                        </p>
                      );
                    }
                    
                    // Image 3
                    if (paragraphs.length > 4) {
                      elements.push(
                        <img
                          key="img-3"
                          src={post.images[2]}
                          alt={`${post.title} - Image 3`}
                          className="w-full h-auto object-cover my-8 rounded-lg"
                        />
                      );
                    }
                    
                    // Next 2 paragraphs (5-6)
                    for (let i = 4; i < Math.min(6, paragraphs.length); i++) {
                      elements.push(
                        <p key={`p-${i}`} className="mb-6 text-gray-700 leading-relaxed text-lg">
                          {paragraphs[i]}
                        </p>
                      );
                    }
                    
                    // Image 4
                    if (paragraphs.length > 6) {
                      elements.push(
                        <img
                          key="img-4"
                          src={post.images[3]}
                          alt={`${post.title} - Image 4`}
                          className="w-full h-auto object-cover my-8 rounded-lg"
                        />
                      );
                    }
                    
                    // Remaining paragraphs
                    for (let i = 6; i < paragraphs.length; i++) {
                      elements.push(
                        <p key={`p-${i}`} className="mb-6 text-gray-700 leading-relaxed text-lg">
                          {paragraphs[i]}
                        </p>
                      );
                    }
                    
                    return elements;
                  })()}
                </>
              ) : (
                post.content.split('\n\n').map((paragraph, index) => (
                  paragraph.trim() && <p key={index} className="mb-6 text-gray-700 leading-relaxed text-lg">{paragraph}</p>
                ))
              )}
            </div>

            {/* Social Sharing Section */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-[#0B2A4A] mb-4">Share this article</h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(post.title + ' — Read here: ' + shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-lg transition-colors"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span className="font-medium">WhatsApp</span>
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-black hover:bg-gray-800 text-white rounded-lg transition-colors"
                >
                  <XIcon className="h-5 w-5" />
                  <span className="font-medium">X</span>
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-[#0077B5] hover:bg-[#006399] text-white rounded-lg transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="font-medium">LinkedIn</span>
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-[#1877F2] hover:bg-[#1566D6] text-white rounded-lg transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                  <span className="font-medium">Facebook</span>
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent('Check out this article: ' + shareUrl)}`}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                >
                  <Mail className="h-5 w-5" />
                  <span className="font-medium">Email</span>
                </a>
                <button
                  onClick={() => copyToClipboard(shareUrl)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#0B2A4A] hover:bg-[#163D5B] text-white rounded-lg transition-colors"
                >
                  {linkCopied ? <Check className="h-5 w-5" /> : <Share2 className="h-5 w-5" />}
                  <span className="font-medium">{linkCopied ? 'Copied!' : 'Copy Link'}</span>
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Comments Section */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-[#0B2A4A] mb-6">
            Comments ({comments.length})
          </h2>

          {/* Comment Form */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-[#0B2A4A] mb-4">Leave a Comment</h3>
            <div className="bg-[#F8F6F1] rounded-xl p-6 space-y-4">
              {/* Name + Email row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5" htmlFor="comment-name">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="comment-name"
                    name="comment-name"
                    type="text"
                    placeholder="Your name"
                    value={commenterName}
                    onChange={(e) => setCommenterName(e.target.value)}
                    className="bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5" htmlFor="comment-email">
                    Email <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <Input
                    id="comment-email"
                    name="comment-email"
                    type="email"
                    placeholder="your@email.com"
                    value={commenterEmail}
                    onChange={(e) => setCommenterEmail(e.target.value)}
                    className="bg-white"
                  />
                </div>
              </div>

              {/* Comment textarea */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5" htmlFor="comment-text">
                  Comment <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="comment-text"
                  name="comment-text"
                  rows={4}
                  placeholder="Share your thoughts on this article…"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) handleComment();
                  }}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-[#0B2A4A] focus:border-[#0B2A4A] outline-none transition-all resize-none text-sm leading-relaxed"
                />
              </div>

              {/* Submit row */}
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-400">Ctrl + Enter to submit</p>
                <Button
                  onClick={handleComment}
                  disabled={!commenterName.trim() || !commentText.trim()}
                  className="bg-[#0B2A4A] hover:bg-[#163D5B] px-6"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Post Comment
                </Button>
              </div>

              {/* Success message */}
              {commentSubmitted && (
                <div className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-3 text-sm font-medium">
                  <Check className="h-4 w-4 shrink-0" />
                  Thank you! Your comment has been posted.
                </div>
              )}
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-6">
            {comments.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No comments yet. Be the first to comment!
              </p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="border-b border-gray-200 pb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0B2A4A] text-white flex items-center justify-center font-bold">
                      {comment.userName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-[#0B2A4A]">{comment.userName}</p>
                        <span className="text-xs text-gray-500">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-gray-700">{comment.comment}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}