import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import heroImage from "@assets/image_1757648615773.png";

export default function BlogPostStickers() {
  return (
    <AppLayout>
      {/* Hero Image at very top */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        <img 
          src={heroImage}
          alt="People placing democracy and activism stickers in various public spaces"
          className="absolute inset-0 w-full h-full object-cover filter brightness-[1.15] contrast-105 saturate-110"
          data-testid="img-hero-stickers"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-transparent"></div>
      </section>

      {/* Navigation back to blog - below hero image */}
      <section className="bg-white border-b">
        <div className="container mx-auto max-w-4xl px-4 py-4">
          <Link 
            href="/blog"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors"
            data-testid="link-back-to-blog"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Stories of Impact
          </Link>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-8 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="px-2">
            {/* Title */}
            <header className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="text-article-title">
                <span className="inline-block">Stick up</span>{' '}
                <span className="inline-block">for your</span>{' '}
                <span className="inline-block">rights! Be</span>{' '}
                <span className="inline-block">Creative and</span>{' '}
                <span className="inline-block">spread hope</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed font-medium mb-4">
                Ever wanted to reach people you'll never meet with your most important message for years into the future? Stick around and read this!
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Sticker campaigns create visible solidarity in public spaces, letting people know they're not alone while inspiring others to join movements. With permission and creativity, small adhesive messages become powerful tools for lasting civic engagement.
              </p>
            </header>

            {/* Article Sections */}
            <div className="max-w-none px-2">
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Why Sticker Campaigns Work So Well</h2>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Unlike signs that get taken down after events or posts that disappear in social media feeds, stickers create semi-permanent visibility. A well-placed democracy sticker can influence hundreds of people over months or years.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Stickers work because they're everywhere people look—on bulletin boards, coffee shop windows, bike racks, and community centers. They create a sense of presence and community even when activists aren't physically there.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The psychology is powerful: seeing evidence that others care about democracy makes people feel less isolated in their concerns and more likely to take action themselves.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Getting Permission First: The Smart Approach</h2>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Permission-based sticker campaigns are more effective and sustainable than guerrilla approaches. Business owners who say yes become allies, and you avoid legal issues that can derail your message.
                </p>
                
                <h3 className="text-xl font-medium text-gray-800 mb-3">Where to Ask for Permission</h3>
                <ul className="text-gray-700 mb-4 space-y-2 list-disc ml-6">
                  <li>Independent coffee shops and bookstores</li>
                  <li>Community centers and libraries</li>
                  <li>College campuses and student centers</li>
                  <li>Cooperative businesses and social enterprises</li>
                  <li>Bike shops and outdoor gear stores</li>
                  <li>Community bulletin boards in grocery stores</li>
                </ul>

                <h3 className="text-xl font-medium text-gray-800 mb-3">How to Ask Successfully</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Approach managers or owners during slow periods. Show them your sticker design and explain your message. Emphasize that you're promoting civic engagement, not partisan politics.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Offer to place stickers only in designated areas like bulletin boards or windows. Many businesses appreciate activism that encourages community involvement.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Designing Stickers That Make Impact</h2>
                
                <h3 className="text-xl font-medium text-gray-800 mb-3">Message Guidelines</h3>
                <ul className="text-gray-700 mb-4 space-y-2 list-disc ml-6">
                  <li><strong>"VOTE!"</strong> - Simple, universal, powerful</li>
                  <li><strong>"Your Voice Matters"</strong> - Encouraging and inclusive</li>
                  <li><strong>"Democracy Depends on You"</strong> - Personal responsibility</li>
                  <li><strong>"Be the Change"</strong> - Actionable inspiration</li>
                  <li><strong>"Every Vote Counts"</strong> - Emphasizes individual impact</li>
                </ul>

                <h3 className="text-xl font-medium text-gray-800 mb-3">Design Tips</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Keep text large and readable from 3 feet away. Use high contrast colors—dark text on light backgrounds works best. Limit messages to 3-4 words maximum for instant comprehension.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Include simple graphics or symbols that reinforce your message. A ballot box, checkmark, or raised fist can make stickers more visually appealing and memorable.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Consider weather resistance if placing outdoors. Vinyl stickers with UV protection will keep your message visible longer.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Strategic Placement for Maximum Visibility</h2>
                
                <h3 className="text-xl font-medium text-gray-800 mb-3">High-Traffic Indoor Locations</h3>
                <ul className="text-gray-700 mb-4 space-y-2 list-disc ml-6">
                  <li>Coffee shop bulletin boards and windows</li>
                  <li>Library community boards</li>
                  <li>Campus student centers and dining halls</li>
                  <li>Community center event boards</li>
                  <li>Bookstore windows and community walls</li>
                </ul>

                <h3 className="text-xl font-medium text-gray-800 mb-3">Outdoor Opportunities (With Permission)</h3>
                <ul className="text-gray-700 mb-4 space-y-2 list-disc ml-6">
                  <li>Bike racks outside popular businesses</li>
                  <li>Community garden tool sheds</li>
                  <li>Farmers market vendor stalls</li>
                  <li>Outdoor event bulletin boards</li>
                  <li>Public art installations (check local rules)</li>
                </ul>

                <p className="text-gray-700 leading-relaxed">
                  Focus on places where people naturally pause and look around—waiting areas, checkout lines, and seating areas work especially well.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Where to Get Your Stickers Printed</h2>
                
                <h3 className="text-xl font-medium text-gray-800 mb-3">Budget-Friendly Options</h3>
                <ul className="text-gray-700 mb-4 space-y-2 list-disc ml-6">
                  <li><strong>AllStickerPrinting</strong> - Starting at $11 for 10 stickers, price-beat guarantee</li>
                  <li><strong>PrintPlace</strong> - Great for bulk orders (250+), 1-2 day turnaround</li>
                  <li><strong>48HourPrint</strong> - Weather-resistant options, quick delivery</li>
                </ul>

                <h3 className="text-xl font-medium text-gray-800 mb-3">Premium Quality Options</h3>
                <ul className="text-gray-700 mb-4 space-y-2 list-disc ml-6">
                  <li><strong>Sticker Mule</strong> - Professional grade, free worldwide shipping</li>
                  <li><strong>MakeStickers</strong> - 2-day turnaround, printed in USA</li>
                  <li><strong>StickerYou</strong> - No minimums, complete customization</li>
                </ul>

                <h3 className="text-xl font-medium text-gray-800 mb-3">Cost-Saving Tips</h3>
                <ul className="text-gray-700 mb-4 space-y-2 list-disc ml-6">
                  <li>Order in rolls for 250+ pieces (better value than singles)</li>
                  <li>Compare bulk pricing - can be as low as $0.26 per sticker</li>
                  <li>Look for free digital proofs and design assistance</li>
                  <li>Use price matching guarantees when available</li>
                </ul>

                <h3 className="text-xl font-medium text-gray-800 mb-3">Material Guide</h3>
                <ul className="text-gray-700 mb-6 space-y-2 list-disc ml-6">
                  <li><strong>Paper stickers</strong> - Indoor use, cheapest option</li>
                  <li><strong>BOPP</strong> - Water/oil resistant for moderate outdoor use</li>
                  <li><strong>Vinyl</strong> - Weatherproof for long-term outdoor placement</li>
                  <li><strong>Clear options</strong> - Perfect for window applications</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Making It a Group Activity</h2>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Sticker campaigns work best as team efforts. Organize design sessions where groups brainstorm messages and create artwork together. Different perspectives lead to more effective messaging.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Create distribution teams that visit different neighborhoods or business districts. Two-person teams work well—one person to ask permission, another to place stickers and engage in conversations.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Document your campaign with photos (with permission) to share on social media. This amplifies your message beyond the physical stickers and inspires others to start their own campaigns.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Measuring Your Impact</h2>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Track where you place stickers and revisit locations after a few weeks. Note which messages and locations generate the most engagement or conversation.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Social media can amplify your campaign. Encourage people to share photos of your stickers with specific hashtags. This creates digital conversations around your physical activism.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The real impact often happens in conversations you'll never see—someone notices your sticker, thinks about voting, and eventually takes action. Trust that your message is working even when you can't measure it directly.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Building Long-Term Campaigns</h2>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Successful sticker campaigns evolve over time. Start with basic "VOTE!" messages, then add issue-specific stickers as elections approach or current events create opportunities.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Build relationships with business owners who welcome your stickers. These allies become distribution partners who can display new messages and connect you with other supportive businesses.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Consider seasonal campaigns—voter registration drives before deadlines, democracy appreciation around holidays, or issue-specific messaging when relevant legislation is being discussed.
                </p>
              </section>

              <section className="bg-blue-50 p-6 rounded-lg mx-2">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Ready to Stick Up for Democracy?</h2>
                <p className="text-gray-700 leading-relaxed">
                  Your message can reach people you'll never meet for years into the future. A simple sticker placed today might inspire someone to vote in the next election, volunteer for a cause, or start their own activism.
                </p>
                <p className="text-gray-700 mt-4 font-medium">
                  Democracy thrives when citizens participate—and sometimes participation starts with sticking up for what you believe.
                </p>
              </section>
            </div>
          </div>
        </div>
      </article>

      {/* Back to blog link at bottom */}
      <section className="py-8 px-4 bg-white">
        <div className="container mx-auto max-w-3xl text-center">
          <Link 
            href="/blog"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors font-medium"
            data-testid="link-back-to-blog-bottom"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to all Stories of Impact
          </Link>
        </div>
      </section>
    </AppLayout>
  );
}