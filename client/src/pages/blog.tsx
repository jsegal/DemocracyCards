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
      {/* Hero Banner - horizontal strip showing all 6 gardeners */}
      <section className="relative h-[300px] md:h-[350px] overflow-hidden">
        {/* Hero Image - positioned to show all 6 people horizontally */}
        <img 
          src="/blog-hero-final.png" 
          alt="Community garden with people"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '50% 60%' }}
        />
        
        
        {/* Stories of Impact text overlay at bottom of garden image */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="bg-white shadow-lg rounded-t-lg mx-4 mb-0 p-6 max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              STORIES OF IMPACT: Your Community in Action
            </h2>
            <p className="text-gray-700">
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