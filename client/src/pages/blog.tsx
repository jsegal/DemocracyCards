import { Link } from "wouter";
import { useIsMobile } from "@/hooks/use-mobile";
import { Home, Archive, BookOpen, Clock } from "lucide-react";

export default function Blog() {
  const isMobile = useIsMobile();
  
  // Sample blog posts data - we'll replace with real data later
  const blogPosts = [
    {
      id: 1,
      title: "How to show up in inspiring ways, make friends and allies",
      excerpt: "Protest are a sign of the times we live in today. In this blog update we share inspiring ideas, tips, and resources to help you make a difference.",
      image: "/blog-protest.png",
      link: "#"
    },
    {
      id: 2,
      title: "Stick up for your rights! Be Creative and spread hope.",
      excerpt: "Putting up stickers in spots where you get permission to place them can help people know they are not alone and inspire them to join your efforts.",
      image: "/blog-stickers.png", 
      link: "#"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Full-screen Hero Section with integrated header like mockup */}
      <section className="relative h-screen bg-cover bg-[position:50%_85%] md:bg-center" 
               style={{ 
                 backgroundImage: 'url("/blog-hero-final.png")'
               }}>
        {/* Light gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/15 to-transparent"></div>
        
        {/* Democracy Wins! header overlay directly on image */}
        <div className="absolute top-0 left-0 right-0 z-10 p-4 pt-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <span className="text-blue-600 font-bold">✓</span>
            </div>
            <h1 className="text-white text-xl font-semibold">Democracy Wins!</h1>
          </div>
        </div>
        
        {/* Text overlay box positioned like in mockup */}
        <div className="absolute bottom-20 md:bottom-32 left-4 right-4 z-10">
          <div className="bg-white/90 shadow-lg rounded-lg p-6 max-w-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              STORIES OF IMPACT: Your Community in Action
            </h2>
            <p className="text-gray-700 text-sm">
              Learn how you can get started with your daily action card ideas with our latest blog updates!
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="space-y-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-lg overflow-hidden">
                {/* Large Preview Image */}
                <div className="h-64 bg-gray-200 bg-cover bg-center rounded-t-lg"
                     style={{ 
                       backgroundImage: `url(${post.image})`,
                       backgroundSize: 'cover',
                       backgroundPosition: 'center'
                     }}>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-3">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <Link 
                    href={post.link}
                    className="text-cyan-400 hover:text-cyan-500 text-sm font-medium transition-colors"
                    data-testid={`link-continue-reading-${post.id}`}
                  >
                    Continue Reading →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Navigation */}
      {isMobile && (
        <nav className="fixed bottom-0 left-0 right-0 border-t border-border z-40" style={{ backgroundColor: '#061d71' }}>
          <div className="grid grid-cols-4 py-2 place-items-center">
            <Link 
              href="/"
              className="flex flex-col items-center py-3 px-2 mx-1 rounded-xl transition-all duration-300 text-white hover:text-cyan-400 active:text-cyan-400 focus-visible:text-cyan-400"
              data-testid="nav-today"
            >
              <Home className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">Today</span>
            </Link>
            
            <Link 
              href="/archive"
              className="flex flex-col items-center py-3 px-2 mx-1 rounded-xl transition-all duration-300 text-white hover:text-cyan-400 active:text-cyan-400 focus-visible:text-cyan-400"
              data-testid="nav-archive"
            >
              <Archive className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">Archive</span>
            </Link>
            
            <Link 
              href="/resources"
              className="flex flex-col items-center py-3 px-2 mx-1 rounded-xl transition-all duration-300 text-white hover:text-cyan-400 active:text-cyan-400 focus-visible:text-cyan-400"
              data-testid="nav-resources"
            >
              <BookOpen className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">Resources</span>
            </Link>
            
            <Link 
              href="/history"
              className="flex flex-col items-center py-3 px-2 mx-1 rounded-xl transition-all duration-300 text-white hover:text-cyan-400 active:text-cyan-400 focus-visible:text-cyan-400"
              data-testid="nav-history"
            >
              <Clock className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">History</span>
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}