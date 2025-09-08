import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Privacy() {
  return (
    <AppLayout>
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-4 font-serif">Privacy Policy</h1>
            <p className="text-muted-foreground">
              How we protect your privacy while empowering democracy
            </p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Information We Collect</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <p>
                  Democracy Wins! is designed with privacy in mind. We collect minimal information:
                </p>
                <ul>
                  <li>
                    <strong>Anonymous User ID:</strong> A randomly generated identifier stored in your browser's 
                    local storage to provide personalized card rotation. This ID cannot be traced back to you.
                  </li>
                  <li>
                    <strong>Card View History:</strong> Which cards you've seen and when, stored locally 
                    in your browser for the archive feature.
                  </li>
                  <li>
                    <strong>Analytics:</strong> If enabled, we use Cloudflare Web Analytics for 
                    privacy-friendly website analytics that don't track individuals.
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>What We Don't Collect</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <p>We do not collect, store, or track:</p>
                <ul>
                  <li>Personal information (name, email, phone number)</li>
                  <li>Location data beyond timezone for card timing</li>
                  <li>Browsing history outside this application</li>
                  <li>Social media profiles or contacts</li>
                  <li>Any data that could identify you personally</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Storage & Security</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <p>
                  Your card viewing history is stored locally in your browser and never transmitted 
                  to our servers. Admin account information is securely encrypted and protected with 
                  two-factor authentication.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Third-Party Services</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <p>
                  When you share cards, you may be directed to third-party social media platforms. 
                  These services have their own privacy policies. We recommend reviewing them before sharing.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <p>
                  Questions about this privacy policy? Contact us through our{" "}
                  <a href="/feedback" className="text-primary hover:underline">feedback page</a>.
                </p>
                <p className="text-xs text-muted-foreground mt-4">
                  Last updated: September 3, 2024
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
