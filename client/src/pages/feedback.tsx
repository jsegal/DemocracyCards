import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { MessageCircle, Send } from "lucide-react";

export default function Feedback() {
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    email: '',
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.message.trim()) {
      toast({
        title: "Message required",
        description: "Please enter your feedback message",
        variant: "destructive",
      });
      return;
    }

    const feedbackEmail = 'feedback@democracywins.com'; // TODO: Use env var
    const subject = formData.subject || 'Democracy Wins! Feedback';
    const body = `Message: ${formData.message}\n\n${formData.email ? `Reply to: ${formData.email}` : 'No reply email provided'}`;
    
    const mailtoUrl = `mailto:${feedbackEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    
    toast({
      title: "Opening email client...",
      description: "Your feedback message is ready to send",
    });
    
    // Reset form
    setFormData({ subject: '', message: '', email: '' });
  };

  return (
    <AppLayout>
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4">Feedback</h1>
            <p className="text-muted-foreground">
              Help us improve Democracy Wins! Share your thoughts, suggestions, or report issues.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Send Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="email">Email (optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    data-testid="input-feedback-email"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Provide your email if you'd like a response
                  </p>
                </div>

                <div>
                  <Label htmlFor="subject">Subject (optional)</Label>
                  <Input
                    id="subject"
                    placeholder="What's your feedback about?"
                    value={formData.subject}
                    onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                    data-testid="input-feedback-subject"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    placeholder="Share your thoughts, suggestions, or report any issues..."
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    rows={5}
                    required
                    data-testid="textarea-feedback-message"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full flex items-center justify-center space-x-2"
                  data-testid="button-send-feedback"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Feedback</span>
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Your feedback helps us create better tools for civic engagement. Thank you for 
              helping to strengthen democracy!
            </p>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
