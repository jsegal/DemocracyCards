import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import heroImage from "@assets/generated_images/Friends_making_readable_protest_signs_49f91f59.png";

export default function BlogPostSignMaking() {
  return (
    <AppLayout>
      {/* Hero Image at very top */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        <img 
          src={heroImage}
          alt="Diverse friends gathered around a kitchen table making colorful protest signs"
          className="absolute inset-0 w-full h-full object-cover"
          data-testid="img-hero-sign-making"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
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
                Activism by Artwork!<br />A Sign of the Times
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Making change has never been more creative—or more fun. In a world where civic engagement can feel overwhelming, sometimes the most powerful activism starts with a simple invitation: "Hey, want to come over and make some signs?"
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mt-4">
                A sign-making party transforms solitary advocacy into community building. It's democracy in action, wrapped in creativity and friendship.
              </p>
            </header>

            {/* Article Sections */}
            <div className="max-w-none px-2">
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Why Are Sign-Making Parties So Awesome</h2>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Community engagement feels less daunting when it's social. When you invite friends over to create protest signs, you're doing more than crafting cardboard messages—you're building a movement one conversation at a time.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  People connect through shared purpose. As you pass around markers and debate the perfect slogan, political discussions happen naturally. No lecture halls or heated arguments—just friends collaborating toward common goals.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Planning Your Sign-Making Gathering</h2>
                
                <h3 className="text-xl font-medium text-gray-800 mb-3">Essential Supplies</h3>
                <ul className="text-gray-700 mb-6 space-y-2 list-disc ml-6">
                  <li>Poster board or cardboard (various sizes)</li>
                  <li>Thick markers and paint pens (weather-resistant)</li>
                  <li>Acrylic paints and brushes</li>
                  <li>Stencils for clean lettering</li>
                  <li>Duct tape and wooden stakes</li>
                  <li>Pencils for sketching first</li>
                </ul>

                <h3 className="text-xl font-medium text-gray-800 mb-3">Space Setup</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Choose a well-lit area with plenty of table space. Your kitchen table, garage, or even outdoor patio works perfectly. Lay down newspaper or plastic tablecloths to protect surfaces.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Create stations for different activities. Set up one area for lettering, another for artwork, and a third for assembly. This keeps the creative energy flowing smoothly.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Message Ideas That Make Impact</h2>
                
                <h3 className="text-xl font-medium text-gray-800 mb-3">Voting and Democracy</h3>
                <ul className="text-gray-700 mb-4 space-y-1 list-disc ml-6">
                  <li>"Your Vote = Your Voice"</li>
                  <li>"Democracy Depends on You"</li>
                  <li>"Make Your Mark in November"</li>
                </ul>

                <h3 className="text-xl font-medium text-gray-800 mb-3">Community Engagement</h3>
                <ul className="text-gray-700 mb-4 space-y-1 list-disc ml-6">
                  <li>"Local Action, Global Change"</li>
                  <li>"Neighbors Helping Neighbors"</li>
                  <li>"Community Over Competition"</li>
                </ul>

                <h3 className="text-xl font-medium text-gray-800 mb-3">Issue-Specific Messages</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Keep messages clear and positive. The best protest signs communicate one powerful idea that someone can read quickly while walking or driving by.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Test readability from a distance. Hold your sign across the room—if you can't read it clearly, make the letters bigger or simplify the message.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Making It Memorable</h2>
                
                <h3 className="text-xl font-medium text-gray-800 mb-3">Document the Process</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Take photos of your group creating together. These images become powerful social media content that inspires others to host their own sign-making parties.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Share your finished signs online with hashtags like #SignMakingParty or #CreativeActivism. Your photos might inspire someone else to take action.
                </p>

                <h3 className="text-xl font-medium text-gray-800 mb-3">Plan the Next Steps</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Discuss where and when you'll use your signs. Whether it's a local town hall, peaceful march, or community event, having a plan gives your creative work purpose.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Exchange contact information to stay connected about future civic activities. Many lasting advocacy friendships begin with shared art supplies.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Beyond the Party: Sustained Engagement</h2>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Sign-making parties often spark ongoing civic involvement. Attendees frequently become research partners, event organizers, or regular volunteers for causes they care about.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Consider making it a regular gathering. Monthly sign-making sessions keep your friend group engaged with current issues while maintaining the social, creative element that makes activism approachable.
                </p>

                <h3 className="text-xl font-medium text-gray-800 mb-3">Digital Extensions</h3>
                <ul className="text-gray-700 mb-4 space-y-2 list-disc ml-6">
                  <li>Create a group chat for sharing news and event information</li>
                  <li>Start a social media group to coordinate future actions</li>
                  <li>Plan follow-up activities like letter-writing parties or community volunteering</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">The Ripple Effect</h2>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Every person who attends becomes an organizer. When someone enjoys their first sign-making party, they often host their own. This organic growth creates networks of engaged citizens who support each other's advocacy efforts.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Visual activism works. Well-designed signs grab attention, spark conversations, and make complex issues accessible. Your kitchen table creativity might influence policy decisions at city hall.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Getting Started This Week</h2>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Pick a date and send the invitations. A simple text saying "Sign-making party this Saturday—bring snacks and opinions!" is all you need.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Choose one issue that matters to your friend group. Starting with shared concerns makes the first party easier to organize and more likely to succeed.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Remember: perfect signs aren't the goal—engaged citizens are. Even wobbly lettering and crooked lines carry powerful messages when held by people who care.
                </p>
              </section>

              <section className="bg-blue-50 p-6 rounded-lg mx-2">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Ready to Get Started?</h2>
                <p className="text-gray-700 leading-relaxed">
                  The next time you feel frustrated about current events, grab some poster board instead of your phone. Invite friends over, make some signs, and watch how creativity transforms individual concern into collective power.
                </p>
                <p className="text-gray-700 mt-4 font-medium">
                  Democracy happens when citizens participate—and sometimes participation starts with picking up a marker.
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