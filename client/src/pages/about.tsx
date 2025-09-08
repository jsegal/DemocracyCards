import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Vote, Heart, Users } from "lucide-react";

export default function About() {
  return (
    <AppLayout>
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Vote className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4 font-serif">About Democracy Wins!</h1>
            <p className="text-lg text-muted-foreground">
              Empowering civic engagement through daily action
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2 font-serif">Our Mission</h3>
                <p className="text-muted-foreground text-sm">
                  We believe democracy thrives when citizens take small, meaningful actions every day. 
                  Our daily cards provide simple, actionable ways to strengthen democratic institutions 
                  and civic engagement in your community.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2 font-serif">How It Works</h3>
                <p className="text-muted-foreground text-sm">
                  Each day, you'll receive a personalized democracy action card. Share these cards 
                  with friends, family, and your network to amplify the impact. Together, we can 
                  make democracy stronger, one action at a time.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="p-6 text-center">
              <h3 className="text-lg font-semibold text-card-foreground mb-4 font-serif">Get Involved</h3>
              <p className="text-muted-foreground mb-4">
                Democracy Wins! is a grassroots initiative focused on civic education and engagement. 
                Every action matters, and every voice counts in building a stronger democracy.
              </p>
              <p className="text-sm text-muted-foreground">
                For questions, feedback, or suggestions, visit our{" "}
                <a href="/feedback" className="text-primary hover:underline">
                  feedback page
                </a>.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </AppLayout>
  );
}
