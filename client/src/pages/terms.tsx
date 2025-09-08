import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

export default function Terms() {
  return (
    <AppLayout>
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-4 font-serif">Terms of Service & Disclaimer</h1>
            <p className="text-muted-foreground">
              Important information about using Democracy Wins!
            </p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                  <span>Important Disclaimer</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 mb-4">
                  <p className="text-amber-800 dark:text-amber-200">
                    <strong>Disclaimer:</strong> The information provided by Democracy Wins! is for general 
                    civic engagement and educational purposes only and does not constitute legal advice. 
                    We do not guarantee completeness or timeliness of external resources. Links to 
                    third-party sites are provided for convenience; we are not responsible for their content. 
                    Always verify voter information with your local election officials.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Acceptable Use</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <p>By using Democracy Wins!, you agree to:</p>
                <ul>
                  <li>Use the service for lawful civic engagement purposes</li>
                  <li>Respect the rights and dignity of all community members</li>
                  <li>Verify information independently before taking action</li>
                  <li>Follow local laws and regulations regarding political activities</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Content & Resources</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <p>
                  Democracy Wins! curates educational content about civic engagement. While we strive 
                  for accuracy, we encourage users to verify information with official sources. 
                  External links are provided for convenience and do not constitute endorsement.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Limitation of Liability</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <p>
                  Democracy Wins! provides information and tools "as is" without warranties. We are 
                  not liable for any outcomes resulting from actions taken based on our content. 
                  Users are responsible for verifying information and complying with applicable laws.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Changes to Terms</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <p>
                  We may update these terms periodically. Continued use of the service constitutes 
                  acceptance of any changes. For questions about these terms, please contact us 
                  through our{" "}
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
