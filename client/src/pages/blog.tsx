import { Link } from "wouter";
import { AppLayout } from "@/components/AppLayout";

export default function Blog() {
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
    <AppLayout>
      {/* Hero Banner - horizontal strip showing all 6 gardeners exactly like mockup */}
      <section className="relative h-[35vh] overflow-hidden">
        {/* Hero Image - cropped to show full group horizontally */}
        <img 
          src="/blog-hero-final.png" 
          alt="Community garden with people"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ objectPosition: '50% 35%' }}
        />
        
        {/* Light gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/15 to-transparent"></div>
        
        {/* "Democracy Wins!" header with dark background bar at very top */}
        <div className="absolute top-0 left-0 right-0 z-10" style={{ backgroundColor: 'rgba(6, 29, 113, 0.9)' }}>
          <div className="flex items-center gap-2 px-4 py-3">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <span className="text-blue-600 font-bold">✓</span>
            </div>
            <h1 className="text-white text-xl font-semibold">Democracy Wins!</h1>
          </div>
        </div>
        
        {/* Text overlay box positioned at bottom */}
        <div className="absolute bottom-4 left-4 right-4 z-10">
          <div className="bg-white/95 shadow-lg rounded-lg p-4 max-w-md">
            <h2 className="text-lg font-bold text-gray-900 mb-1">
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
    </AppLayout>
  );
}