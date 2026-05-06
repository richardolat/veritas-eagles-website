import { useState, useEffect } from "react";
import { Calendar, User, Share2, Linkedin, Facebook, Mail, ArrowRight, Search, BookOpen, Heart, MessageCircle } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { XIcon } from "./ui/x-icon";
import { BlogPostView } from "./BlogPostView";
import { seedBlogPosts } from "../utils/seedBlogPosts";
import { projectId, publicAnonKey } from '../utils/supabase/info';
import vecsLogo from "figma:asset/a1de3397e82396940f78129a039f8b549fb4076e.png";
import nafaTeamImage from "figma:asset/81ab22cceb9bb75d08f3074fbf7977fb8c23fbc6.png";
import nafaAwardImage from "figma:asset/8be2b27fd4a0d22508b1d913c273b65586b3cc9c.png";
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
  status: string;
}

interface BlogPageProps {
  initialPostId?: string | null;
}

export function BlogPage({ initialPostId }: BlogPageProps = {}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showPosts, setShowPosts] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(initialPostId || null);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");

  const categories = ["All", "Updates"];

  // Initialize blog posts on first load and handle initial post ID
  useEffect(() => {
    seedBlogPosts();
    loadBlogPosts();
    
    // If we have an initialPostId, set it to show that post
    if (initialPostId) {
      setSelectedPostId(initialPostId);
    }
  }, [initialPostId]);

  const loadBlogPosts = () => {
    const posts = JSON.parse(localStorage.getItem("blogPosts") || "[]");
    setBlogPosts(posts);
  };

  const getPostStats = (postId: string) => {
    const likes = JSON.parse(localStorage.getItem("blogLikes") || "{}");
    const comments = JSON.parse(localStorage.getItem("blogComments") || "[]");
    
    const postLikes = likes[postId]?.count || 0;
    const postComments = comments.filter((c: any) => c.postId === postId).length;
    
    return { likes: postLikes, comments: postComments };
  };

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch && post.status === "published";
  });

  const handleNewsletterSubscribe = () => {
    if (!newsletterEmail) {
      setNewsletterMessage("Please enter your email");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newsletterEmail)) {
      setNewsletterMessage("Please enter a valid email");
      return;
    }

    // Store newsletter subscription
    const subscribers = JSON.parse(localStorage.getItem("newsletterSubscribers") || "[]");
    if (!subscribers.includes(newsletterEmail)) {
      subscribers.push(newsletterEmail);
      localStorage.setItem("newsletterSubscribers", JSON.stringify(subscribers));
    }

    setNewsletterMessage("Thank you for subscribing!");
    setNewsletterEmail("");
    
    setTimeout(() => setNewsletterMessage(""), 3000);
  };

  // If viewing a specific post
  if (selectedPostId) {
    return (
      <BlogPostView 
        postId={selectedPostId} 
        onBack={() => setSelectedPostId(null)} 
      />
    );
  }

  // Show blog posts list
  if (showPosts) {
    return (
      <div className="min-h-screen bg-[#F5F7FA]">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#0A3D62] via-[#3C6382] to-[#0A3D62] text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Button
              onClick={() => setShowPosts(false)}
              variant="ghost"
              className="text-white hover:bg-white/10 mb-4"
            >
              ← Back to Home
            </Button>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">All Posts</h1>
            <p className="text-xl text-[#82CCDD]">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'} found
            </p>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-16">
                <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-xl text-gray-600">No posts found</p>
                <p className="text-gray-500 mt-2">Try adjusting your search or category filter</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => {
                  const stats = getPostStats(post.id);
                  // Use the imageUrl from post data (which is now the first image for NCU)
                  const postImage = post.imageUrl || (post.id === "post-grassroots-loyalists" ? grassrootsImage : headlineImage);
                  return (
                    <Card 
                      key={post.id} 
                      className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                      onClick={() => setSelectedPostId(post.id)}
                    >
                      <img
                        src={postImage}
                        alt={post.title}
                        className="w-full h-48 object-cover"
                      />
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                          <span className="bg-[#0A3D62] text-white px-3 py-1 rounded-full text-xs font-semibold">
                            {post.category}
                          </span>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(post.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-[#0A3D62] mb-3 hover:text-[#3C6382] transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t">
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Heart className="h-4 w-4" />
                              <span>{stats.likes}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageCircle className="h-4 w-4" />
                              <span>{stats.comments}</span>
                            </div>
                          </div>
                          <Button variant="ghost" className="text-[#0A3D62] hover:text-[#3C6382] p-0">
                            Read More <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>
    );
  }

  // Landing page (original design)
  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0A3D62] via-[#3C6382] to-[#0A3D62] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Insight Hub</h1>
            <p className="text-xl md:text-2xl text-[#82CCDD] mb-8">
              Strategic insights, success stories, and thought leadership from the PR industry
            </p>
            <Button 
              onClick={() => setShowPosts(true)}
              className="bg-white text-[#0A3D62] hover:bg-[#82CCDD] px-8 py-6 text-lg"
            >
              Explore Posts <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setShowPosts(true);
                }}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? "bg-[#0A3D62] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-[#82CCDD] hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Search and Newsletter Section */}
      <section className="py-12 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Search */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-[#0A3D62] mb-4">Search Articles</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Search by keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      setShowPosts(true);
                    }
                  }}
                  className="pl-10 py-6 text-lg"
                />
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-gradient-to-br from-[#0A3D62] to-[#3C6382] p-8 rounded-lg shadow-md text-white">
              <h3 className="text-2xl font-bold mb-4">Subscribe to Our Newsletter</h3>
              <p className="text-[#82CCDD] mb-4">
                Get the latest insights delivered to your inbox
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 py-6 text-gray-900"
                />
                <Button 
                  className="bg-white text-[#0A3D62] hover:bg-[#82CCDD] px-6"
                  onClick={handleNewsletterSubscribe}
                >
                  Subscribe
                </Button>
              </div>
              {newsletterMessage && (
                <p className="text-sm mt-2" style={{ color: newsletterMessage.includes("Thank") ? "green" : "red" }}>
                  {newsletterMessage}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts Preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#0A3D62] mb-8 text-center">Featured Stories</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Featured Post 1 - NAFA Success Story */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer" onClick={() => setShowPosts(true)}>
              <img
                src={nafaTeamImage}
                alt="NAFA Team"
                className="w-full h-64 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                  <span className="bg-[#0A3D62] text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Case Studies
                  </span>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>Dec 15, 2024</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#0A3D62] mb-3 hover:text-[#3C6382] transition-colors">
                  How We Elevated NAFA's Brand Presence
                </h3>
                <p className="text-gray-600 mb-4">
                  A comprehensive look at our strategic partnership with Nigerian America Flag Football and the impact of our PR campaigns.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-600">
                    <User className="h-4 w-4" />
                    <span className="text-sm">Veritas Team</span>
                  </div>
                  <Button variant="ghost" className="text-[#0A3D62] hover:text-[#3C6382]">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Featured Post 2 - Industry Insights */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer" onClick={() => setShowPosts(true)}>
              <img
                src={nafaAwardImage}
                alt="NAFA Award"
                className="w-full h-64 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                  <span className="bg-[#3C6382] text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Industry Insights
                  </span>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>Dec 10, 2024</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#0A3D62] mb-3 hover:text-[#3C6382] transition-colors">
                  The Future of Sports PR in Nigeria
                </h3>
                <p className="text-gray-600 mb-4">
                  Exploring emerging trends in sports public relations and how Nigerian brands can leverage new opportunities.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-600">
                    <User className="h-4 w-4" />
                    <span className="text-sm">Veritas Team</span>
                  </div>
                  <Button variant="ghost" className="text-[#0A3D62] hover:text-[#3C6382]">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* View All Button */}
          <div className="text-center">
            <Button 
              onClick={() => setShowPosts(true)}
              className="bg-[#0A3D62] text-white hover:bg-[#3C6382] px-8 py-6 text-lg"
            >
              View All Posts <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Client Spotlight */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#0A3D62] mb-8 text-center">Our Client Success</h2>
          <div className="bg-gradient-to-br from-[#0A3D62] to-[#3C6382] rounded-2xl p-12 text-white">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <img
                src={vecsLogo}
                alt="Veritas Eagles Logo"
                className="w-32 h-32 object-contain"
              />
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold mb-4">Nigerian America Flag Football (NAFA)</h3>
                <p className="text-[#82CCDD] mb-6">
                  Our partnership with NAFA demonstrates the power of strategic communications in building brand awareness and community engagement in the sports industry.
                </p>
                <Button 
                  onClick={() => setShowPosts(true)}
                  className="bg-white text-[#0A3D62] hover:bg-[#82CCDD]"
                >
                  Read the Full Story <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}