import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

export default function Disclaimer() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <AlertTriangle className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            <h1 className="text-3xl font-bold text-foreground font-serif">Disclaimer</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Important information about our independence and non-affiliation
          </p>
        </div>

        {/* Main Disclaimer */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-foreground">Non-Affiliation Notice</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground leading-relaxed">
              This website and application ("Democracy Wins! Daily Idea Cards") are <strong>not affiliated with, endorsed by, or connected to</strong> any political action committee (PAC), political organization, campaign, or political fundraising entity.
            </p>
            
            <p className="text-foreground leading-relaxed">
              We are specifically <strong>not associated with any entity named "Democracy Wins"</strong> that may be involved in political fundraising, campaign activities, or political action committee operations, including but not limited to any PAC registered with the Federal Election Commission.
            </p>
            
            <p className="text-foreground leading-relaxed">
              This is an <strong>independent civic engagement platform</strong> focused exclusively on education, inspiration, and encouraging democratic participation through daily action ideas and historical education.
            </p>
          </CardContent>
        </Card>

        {/* Purpose Clarification */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-foreground">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground leading-relaxed">
              Democracy Wins! Daily Idea Cards is designed to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
              <li>Provide daily inspiration for civic engagement</li>
              <li>Educate users about historical democracy milestones</li>
              <li>Encourage non-partisan democratic participation</li>
              <li>Offer resources for civic involvement</li>
            </ul>
            
            <p className="text-foreground leading-relaxed">
              We do not engage in political fundraising, campaign activities, or partisan political advocacy.
            </p>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-foreground">Questions?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground leading-relaxed">
              If you have any questions about this disclaimer or our independence, please contact us through the information provided on our About page.
            </p>
            
            <p className="text-sm text-muted-foreground mt-4">
              Last updated: {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </CardContent>
        </Card>

      </div>
    </AppLayout>
  );
}