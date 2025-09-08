import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Card } from "@shared/schema";

// Enhanced caption generation for social media sharing (shared with CardToday)
const getCardDisplayTitle = (cardId: string): string => {
  const cardTitles: Record<string, string> = {
    'card-7': 'Community Outreach',
    'card-8': 'Spread Hope!',
    'card-12': 'Voter Registration!',
    'card-15': 'Local Elections',
    'card-19': 'Civic Education',
    'card-23': 'Town Hall Meeting',
    'card-25': 'Make Democracy Win!',
    'card-31': 'Volunteer Action',
  };
  return cardTitles[cardId] || 'Democracy Action';
};

const getEnhancedCaption = (cardId: string): { twitter: string; facebook: string; linkedin: string; instagram: string } => {
  const actionTitle = getCardDisplayTitle(cardId);
  
  const captions = {
    'card-7': {
      twitter: `🤝 Community Outreach: Small actions, big impact! Every conversation strengthens democracy. Join thousands taking daily action at DemocracyWins.app 💪\n\n#DemocracyWins #CommunityAction #CivicEngagement`,
      facebook: `🤝 Today's Democracy Action: Community Outreach!\n\nEvery conversation with a neighbor, every community meeting attended, every local connection made strengthens our democratic foundation. When we engage with our communities, we build the trust and understanding that democracy needs to thrive.\n\nWhat small step will you take today to connect with your community? Get your daily democracy action at DemocracyWins.app 💪`,
      linkedin: `🤝 Professional Civic Engagement: Community Outreach\n\nStrong communities build strong democracies. As professionals, we have a responsibility to engage with our local communities and strengthen democratic institutions through meaningful connections and participation.\n\nHow will you contribute to community building today? #DemocracyWins #CivicLeadership #CommunityEngagement`,
      instagram: `🤝 Community Outreach Challenge!\n\nEvery conversation matters\nEvery connection counts\nEvery neighbor strengthens democracy\n\n✨ Today's mission: Reach out to your community\n\n💪 Join thousands taking daily action\n\n#DemocracyWins #CommunityAction #CivicEngagement #LocalDemocracy #CommunityBuilding #Hope`
    },
    'card-8': {
      twitter: `✨ Spread Hope! In challenging times, hope is our greatest tool for democratic change. Be the light someone needs today! 🌟\n\nGet daily actions: DemocracyWins.app\n\n#DemocracyWins #SpreadHope`,
      facebook: `✨ Today's Democracy Action: Spread Hope!\n\nIn times of uncertainty, hope becomes our most powerful tool for democratic change. When we share hope, we remind others that their voice matters, their vote counts, and their actions can create positive change.\n\nHow will you spread hope in your community today? Get your daily democracy action at DemocracyWins.app 💪`,
      linkedin: `✨ Leadership Through Hope: Today's Civic Challenge\n\nAs leaders and professionals, spreading hope isn't just nice—it's essential for democratic resilience. When we model optimism and possibility, we inspire others to engage civically and believe in positive change.\n\nHow will you be a beacon of hope today? #DemocracyWins #CivicLeadership #Hope`,
      instagram: `✨ Spread Hope Challenge!\n\nYour hope = Someone's inspiration\nYour encouragement = Their action\nYour positivity = Stronger democracy\n\n🌟 Mission: Be the hope someone needs\n\n💪 Small actions, massive impact\n\n#DemocracyWins #SpreadHope #Hope #Inspiration #CivicEngagement #PositiveChange #Democracy`
    }
    // Add more specific captions as needed...
  };
  
  const defaultCaptions = {
    twitter: `💪 ${actionTitle}! Every small action strengthens our democracy. Join thousands taking daily action at DemocracyWins.app 🇺🇸\n\n#DemocracyWins #CivicAction`,
    facebook: `💪 Today's Democracy Action: ${actionTitle}!\n\nEvery action we take to strengthen our democratic institutions matters. When we engage with our communities and participate in civic life, we build a stronger democracy for everyone.\n\nWhat action will you take today? Get your daily democracy action at DemocracyWins.app`,
    linkedin: `💪 Professional Civic Engagement: ${actionTitle}\n\nAs professionals and leaders, we have a responsibility to strengthen democratic institutions through active participation. Today's challenge focuses on meaningful civic engagement that makes a real difference in our communities.\n\n#DemocracyWins #CivicLeadership #ProfessionalEngagement`,
    instagram: `💪 ${actionTitle} Challenge!\n\nSmall actions create big change\nYour participation strengthens democracy\nTogether we make a difference\n\n✨ Take action today\n\n#DemocracyWins #CivicAction #Democracy #YourActionMatters #MakeADifference #Hope`
  };
  
  return captions[cardId as keyof typeof captions] || defaultCaptions;
};

interface ShareMenuProps {
  card: Card;
  onClose: () => void;
}

export function ShareMenu({ card, onClose }: ShareMenuProps) {
  const { toast } = useToast();

  const shareUrl = window.location.href;
  const captions = getEnhancedCaption(card.id);
  const cardTitle = getCardDisplayTitle(card.id);

  const shareOptions = [
    {
      name: "Facebook",
      icon: "📘",
      color: "bg-blue-500",
      action: "facebook",
      description: "Download image + copy caption"
    },
    {
      name: "X (Twitter)",
      icon: "𝕏",
      color: "bg-gray-900",
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(captions.twitter)}&url=${encodeURIComponent(shareUrl)}`,
      description: "Tweet with hashtags"
    },
    {
      name: "Bluesky",
      icon: "🦋",
      color: "bg-sky-500",
      url: `https://bsky.app/intent/compose?text=${encodeURIComponent(`${captions.twitter}\n\n${shareUrl}`)}`,
      description: "Growing social network"
    },
    {
      name: "LinkedIn",
      icon: "💼",
      color: "bg-blue-700",
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      action: "linkedin",
      description: "Professional network"
    },
    {
      name: "Instagram",
      icon: "📷",
      color: "bg-gradient-to-br from-purple-500 to-pink-500",
      action: "instagram",
      description: "Copy caption + download image"
    },
    {
      name: "WhatsApp",
      icon: "💬",
      color: "bg-green-500",
      url: `https://wa.me/?text=${encodeURIComponent(`${captions.twitter}\n\n${shareUrl}`)}`,
      description: "Message friends & family"
    },
    {
      name: "Email",
      icon: "📧",
      color: "bg-gray-600",
      action: "email",
      description: "Send via email"
    },
  ];

  const handleShareOption = async (option: typeof shareOptions[0]) => {
    if (option.action === "facebook") {
      // Facebook: Download image and copy caption for image post
      try {
        // Download the card image
        const response = await fetch(`/cards/${card.filename}`);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `democracy-card-${card.id}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        
        // Copy the caption
        await navigator.clipboard.writeText(captions.facebook);
        
        // Open Facebook to create new photo post
        window.open('https://www.facebook.com/', '_blank', 'noopener,noreferrer');
        
        toast({ 
          title: "Image downloaded + caption copied!", 
          description: "Create a new Facebook photo post, upload the downloaded image, and paste your caption!" 
        });
      } catch (error) {
        window.open('https://www.facebook.com/', '_blank', 'noopener,noreferrer');
        toast({ 
          title: "Opening Facebook...", 
          description: "Download the card image and copy the caption manually" 
        });
      }
    } else if (option.action === "instagram") {
      // Instagram: Copy optimized caption
      try {
        await navigator.clipboard.writeText(captions.instagram);
        toast({ 
          title: "Instagram caption copied!", 
          description: "Perfect for Instagram! Don't forget to download the card image too." 
        });
      } catch (error) {
        toast({ 
          title: "Copy failed", 
          description: "Please copy the caption manually",
          variant: "destructive" 
        });
      }
    } else if (option.action === "linkedin") {
      // LinkedIn: Copy professional caption and open LinkedIn
      try {
        await navigator.clipboard.writeText(captions.linkedin);
        window.open(option.url, '_blank', 'noopener,noreferrer');
        toast({ 
          title: "LinkedIn caption copied!", 
          description: "Professional message copied - paste it when LinkedIn opens!" 
        });
      } catch (error) {
        window.open(option.url, '_blank', 'noopener,noreferrer');
        toast({ title: "Opening LinkedIn...", description: "Share manually with your professional network" });
      }
    } else if (option.action === "email") {
      // Email: Create formatted email
      const subject = encodeURIComponent(`Democracy Wins! - ${cardTitle}`);
      const body = encodeURIComponent(`Hi!\n\nI wanted to share today's democracy action with you: ${cardTitle}\n\n${captions.facebook}\n\nCheck out the full card and get your own daily democracy actions at: ${shareUrl}\n\nTogether we can strengthen our democracy, one action at a time!\n\nBest regards`);
      
      window.location.href = `mailto:?subject=${subject}&body=${body}`;
      toast({ title: "Opening email app...", description: "Pre-filled message ready to send!" });
    } else if (option.url) {
      window.open(option.url, '_blank', 'noopener,noreferrer');
      toast({ title: "Opening share window...", description: `Sharing to ${option.name} with enhanced message!` });
    }
    
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div 
        className="fixed inset-0 bg-black/50 share-overlay z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        data-testid="overlay-share"
      >
        <motion.div 
          className="absolute bottom-0 left-0 right-0 bg-card rounded-t-2xl p-6"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-6"></div>
          
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-card-foreground">Share this card</h3>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              data-testid="button-close-share"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          <div className="grid grid-cols-3 gap-3 mb-6">
            {shareOptions.map((option) => (
              <Button
                key={option.name}
                variant="ghost"
                className="flex flex-col items-center space-y-2 p-3 h-auto hover:bg-muted/50 transition-colors"
                onClick={() => handleShareOption(option)}
                data-testid={`button-share-${option.name.toLowerCase().replace(/[^a-z]/g, '')}`}
              >
                <div className={`w-12 h-12 ${option.color} rounded-xl flex items-center justify-center text-white text-lg shadow-lg`}>
                  {option.icon}
                </div>
                <span className="text-xs font-medium text-center leading-tight">{option.name}</span>
                <span className="text-[10px] text-muted-foreground text-center leading-tight">{option.description}</span>
              </Button>
            ))}
          </div>
          
          <div className="bg-muted/30 rounded-lg p-3 mb-4">
            <p className="text-xs text-muted-foreground text-center">
              💡 <strong>Pro tip:</strong> Each platform gets a customized message for maximum engagement!
            </p>
          </div>

          <Button 
            variant="outline" 
            className="w-full"
            onClick={onClose}
            data-testid="button-cancel-share"
          >
            Cancel
          </Button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
