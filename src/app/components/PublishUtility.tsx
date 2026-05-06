import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { publishNCUStory } from "../utils/publishNCUStory";
import { CheckCircle2, Newspaper } from "lucide-react";

export function PublishUtility() {
  const [published, setPublished] = useState(false);
  const [postId, setPostId] = useState("");
  const [alreadyExists, setAlreadyExists] = useState(false);

  useEffect(() => {
    // Check if NCU story already exists
    const posts = JSON.parse(localStorage.getItem("blogPosts") || "[]");
    const exists = posts.some((post: any) => 
      post.title.includes("New City University Holds Maiden Matriculation")
    );
    setAlreadyExists(exists);
  }, []);

  const handlePublish = () => {
    const post = publishNCUStory();
    setPostId(post.id);
    setPublished(true);
    
    // Reload after 2 seconds to show the new post
    setTimeout(() => {
      window.location.hash = "blog";
      window.location.reload();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#0A3D62]">
              <Newspaper className="h-6 w-6" />
              Blog Publishing Utility
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {!published ? (
              <>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Ready to Publish:</h3>
                  <p className="text-blue-800 text-sm">
                    <strong>New City University Holds Maiden Matriculation, Expands Access to High-Demand Courses</strong>
                  </p>
                  <p className="text-blue-700 text-sm mt-2">
                    This story includes 2 images and will be published to the Updates category.
                  </p>
                </div>

                <Button 
                  onClick={handlePublish}
                  className="w-full bg-[#0A3D62] hover:bg-[#3C6382]"
                  size="lg"
                >
                  <Newspaper className="mr-2 h-5 w-5" />
                  Publish Story Now
                </Button>

                <p className="text-sm text-gray-600 text-center">
                  This will add the New City University story to your blog immediately.
                </p>
              </>
            ) : (
              <div className="text-center py-8">
                <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-green-900 mb-2">Story Published!</h3>
                <p className="text-gray-600 mb-4">Post ID: {postId}</p>
                <p className="text-sm text-gray-500">Redirecting to blog...</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold text-[#0A3D62] mb-3">About the Blog Database</h3>
          <p className="text-sm text-gray-700 mb-2">
            Your blog uses <strong>browser localStorage</strong> as an internal database. This means:
          </p>
          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-2">
            <li>Stories are stored locally in the browser</li>
            <li>All blog posts persist across sessions</li>
            <li>Images are stored as Base64 data</li>
            <li>Unlimited storage for blog content</li>
            <li>No external database or AI tool needed</li>
          </ul>
          <p className="text-sm text-gray-600 mt-3 italic">
            For production deployment, consider migrating to Supabase for cloud storage and multi-device access.
          </p>
        </div>
      </div>
    </div>
  );
}