import { Link } from "wouter";
import { AppLayout } from "@/components/AppLayout";

export default function Blog() {
  // Sample blog posts data - we'll replace with real data later
  const blogPosts = [
    {
      id: 1,
      title: "Activism by Artwork! A Sign of the Times",
      excerpt: "Making change has never been more creative—or more fun. Learn how sign-making parties transform solitary advocacy into community building through creativity and friendship.",
      image: "/blog-protest.png",
      link: "/blog/activism-by-artwork"
    },
    {
      id: 2,
      title: "Stick up for your rights! Be Creative and spread hope.",
      excerpt: "Ever wanted to reach people you'll never meet with your most important message for years into the future? Learn how permission-based sticker campaigns create lasting visibility for democracy.",
      image: "/blog-stickers.png", 
      link: "/blog/stick-up-for-your-rights"
    },
    {
      id: 3,
      title: "Shine bright! Supporting progressive voices in conservative territory",
      excerpt: "Imagine being a lifelong Democrat and progressive in a deep red state - how isolating that can feel? Learn how to help them feel seen, supported, and less alone through social media solidarity.",
      image: "/blog-blue-dot.png", 
      link: "/blog/shine-bright-blue-dot"
    },
    {
      id: 4,
      title: "Print Your Power! Democracy at Home, Change on the Streets",
      excerpt: "Turn your home printer into a democracy tool! Learn how to download activism memes from social feeds, print them at home, and use guerrilla posting strategies from proven activist art sites.",
      image: "/blog-protest.png",
      link: "/blog/print-protest-signs"
    },
    {
      id: 5,
      title: "Your Voice, Your Story, Your Democracy Platform",
      excerpt: "Ready to launch your podcast or video series? Get comprehensive resources for free platforms, direct setup links, and step-by-step guidance to amplify your democracy message to the world.",
      image: "/blog-protest.png",
      link: "/blog/launch-podcast-or-video"
    },
    {
      id: 6,
      title: "Your Voice in Print: Op-Eds That Defend Democracy",
      excerpt: "Democracy faces real threats, and your local newspaper needs your voice. Learn practical submission strategies, writing templates, and timing guidance to get your op-ed published.",
      image: "/blog-protest.png",
      link: "/blog/submit-op-ed-or-letter"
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
        
        
      </section>

      {/* Stories of Impact text box - overlaps bottom of hero slightly */}
      <section className="px-4 -mt-16 relative z-10">
        <div className="bg-white shadow-lg rounded-lg p-6 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            STORIES OF IMPACT: Your Community in Action
          </h2>
          <p className="text-gray-700">
            Learn how you can get started with your daily action card ideas with our latest blog updates!
          </p>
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
                    href={`${post.link}#top`}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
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