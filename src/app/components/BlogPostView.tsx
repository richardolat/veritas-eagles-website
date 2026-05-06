import { useState, useEffect } from "react";
import { Calendar, User, Heart, MessageCircle, Share2, ArrowLeft, Send, Linkedin, Facebook, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";
import { XIcon } from "./ui/x-icon";
import { WhatsAppIcon } from "./ui/whatsapp-icon";
import headlineImage from "figma:asset/da7a9a3067c86cda438e8dc7ca393d95b47fd55a.png";
import grassrootsImage from "figma:asset/d06f434ba01e10d063b3a9a36e79371b8a805c66.png";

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
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showShareMenu, setShowShareMenu] = useState(false);
  
  // Auth form states
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    loadPost();
    loadLikes();
    loadComments();
    checkCurrentUser();
  }, [postId]);

  const loadPost = () => {
    const posts = JSON.parse(localStorage.getItem("blogPosts") || "[]");
    const foundPost = posts.find((p: BlogPost) => p.id === postId);
    setPost(foundPost || null);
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

  const checkCurrentUser = () => {
    const userId = localStorage.getItem("currentUserId");
    if (userId) {
      const users = JSON.parse(localStorage.getItem("blogUsers") || "[]");
      const user = users.find((u: any) => u.id === userId);
      setCurrentUser(user || null);
    }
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

  const handleAuth = () => {
    setAuthError("");
    
    if (isLogin) {
      // Login
      const users = JSON.parse(localStorage.getItem("blogUsers") || "[]");
      const user = users.find((u: any) => u.email === authEmail && u.password === authPassword);
      
      if (user) {
        localStorage.setItem("currentUserId", user.id);
        setCurrentUser(user);
        setShowAuthModal(false);
        setAuthEmail("");
        setAuthPassword("");
      } else {
        setAuthError("Invalid email or password");
      }
    } else {
      // Register
      if (!authName || !authEmail || !authPassword) {
        setAuthError("All fields are required");
        return;
      }
      
      const users = JSON.parse(localStorage.getItem("blogUsers") || "[]");
      const existingUser = users.find((u: any) => u.email === authEmail);
      
      if (existingUser) {
        setAuthError("Email already registered");
        return;
      }
      
      const newUser = {
        id: `user-${Date.now()}`,
        name: authName,
        email: authEmail,
        password: authPassword,
        createdAt: new Date().toISOString()
      };
      
      users.push(newUser);
      localStorage.setItem("blogUsers", JSON.stringify(users));
      localStorage.setItem("currentUserId", newUser.id);
      setCurrentUser(newUser);
      setShowAuthModal(false);
      setAuthName("");
      setAuthEmail("");
      setAuthPassword("");
    }
  };

  const handleComment = () => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }
    
    if (!commentText.trim()) return;
    
    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      postId,
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      comment: commentText,
      createdAt: new Date().toISOString()
    };
    
    const allComments = JSON.parse(localStorage.getItem("blogComments") || "[]");
    allComments.push(newComment);
    localStorage.setItem("blogComments", JSON.stringify(allComments));
    
    setComments([...comments, newComment]);
    setCommentText("");
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUserId");
    setCurrentUser(null);
  };

  const sharePost = async () => {
    const url = window.location.href;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: post?.title,
          text: post?.excerpt,
          url: url
        });
      } catch (error) {
        // If share fails (user cancels or permission denied), copy to clipboard instead
        if (error instanceof Error && error.name !== 'AbortError') {
          copyToClipboard(url);
        }
      }
    } else {
      copyToClipboard(url);
    }
  };

  const copyToClipboard = (text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text)
        .then(() => {
          alert("Link copied to clipboard!");
        })
        .catch(() => {
          // Fallback if clipboard API fails
          fallbackCopy(text);
        });
    } else {
      fallbackCopy(text);
    }
  };

  const fallbackCopy = (text: string) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      alert("Link copied to clipboard!");
    } catch (err) {
      alert("Unable to copy link. Please copy manually: " + text);
    }
    document.body.removeChild(textArea);
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center">
        <p className="text-xl text-gray-600">Post not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#0A3D62] via-[#3C6382] to-[#0A3D62] text-white py-8">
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
              <span className="bg-[#0A3D62] text-white px-3 py-1 rounded-full text-xs font-semibold">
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

            <h1 className="text-4xl font-bold text-[#0A3D62] mb-6">{post.title}</h1>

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
              <button
                onClick={sharePost}
                className="flex items-center gap-2 text-gray-600 hover:text-[#0A3D62] transition-colors ml-auto"
              >
                <Share2 className="h-5 w-5" />
                <span className="font-medium">Share</span>
              </button>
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
              <h3 className="text-lg font-semibold text-[#0A3D62] mb-4">Share this article</h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(post.title + ' - ' + 'https://veritaseagles.org/blogpost/' + postId)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-lg transition-colors"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span className="font-medium">WhatsApp</span>
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent('https://veritaseagles.org/blogpost/' + postId)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-black hover:bg-gray-800 text-white rounded-lg transition-colors"
                >
                  <XIcon className="h-5 w-5" />
                  <span className="font-medium">X</span>
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://veritaseagles.org/blogpost/' + postId)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-[#0077B5] hover:bg-[#006399] text-white rounded-lg transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="font-medium">LinkedIn</span>
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://veritaseagles.org/blogpost/' + postId)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-[#1877F2] hover:bg-[#1566D6] text-white rounded-lg transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                  <span className="font-medium">Facebook</span>
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent('Check out this article: https://veritaseagles.org/blogpost/' + postId)}`}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                >
                  <Mail className="h-5 w-5" />
                  <span className="font-medium">Email</span>
                </a>
                <button
                  onClick={() => copyToClipboard('https://veritaseagles.org/blogpost/' + postId)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#0A3D62] hover:bg-[#3C6382] text-white rounded-lg transition-colors"
                >
                  <Share2 className="h-5 w-5" />
                  <span className="font-medium">Copy Link</span>
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Comments Section */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-[#0A3D62] mb-6">
            Comments ({comments.length})
          </h2>

          {/* Current User Info */}
          {currentUser && (
            <div className="mb-6 p-4 bg-[#F5F7FA] rounded-lg flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Logged in as</p>
                <p className="font-medium text-[#0A3D62]">{currentUser.name}</p>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="text-red-600 border-red-600 hover:bg-red-50"
              >
                Logout
              </Button>
            </div>
          )}

          {/* Comment Form */}
          <div className="mb-8">
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder={currentUser ? "Write a comment..." : "Login to comment..."}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleComment()}
                className="flex-1"
                disabled={!currentUser}
              />
              <Button
                onClick={handleComment}
                disabled={!currentUser || !commentText.trim()}
                className="bg-[#0A3D62] hover:bg-[#3C6382]"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            {!currentUser && (
              <p className="text-sm text-gray-600 mt-2">
                Please{" "}
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="text-[#0A3D62] font-medium hover:underline"
                >
                  login or register
                </button>{" "}
                to leave a comment
              </p>
            )}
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
                    <div className="w-10 h-10 rounded-full bg-[#0A3D62] text-white flex items-center justify-center font-bold">
                      {comment.userName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-[#0A3D62]">{comment.userName}</p>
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

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold text-[#0A3D62] mb-6">
              {isLogin ? "Login" : "Register"}
            </h2>

            {authError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
                {authError}
              </div>
            )}

            <div className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <Input
                    type="text"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="Enter your name"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <Input
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <Input
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button
                onClick={handleAuth}
                className="flex-1 bg-[#0A3D62] hover:bg-[#3C6382]"
              >
                {isLogin ? "Login" : "Register"}
              </Button>
              <Button
                onClick={() => {
                  setShowAuthModal(false);
                  setAuthError("");
                }}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>

            <p className="text-center text-sm text-gray-600 mt-4">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setAuthError("");
                }}
                className="text-[#0A3D62] font-medium hover:underline"
              >
                {isLogin ? "Register" : "Login"}
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}