import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { AppLayout } from "@/components/AppLayout";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Home, Loader2 } from "lucide-react";
import { SiFacebook, SiX, SiBluesky, SiLinkedin, SiInstagram, SiWhatsapp } from "react-icons/si";
import { HiMail } from "react-icons/hi";
import logoImage from "@assets/new logo with white stroke 2_1757887152291.png";
import { getUserId } from "@/lib/user-tracking";
import { getLocalDateString, getTimezone } from "@/lib/time";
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

export default function Share() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const userId = getUserId();
  const timezone = getTimezone();
  const localDate = getLocalDateString(timezone);

  const { data, isLoading, error } = useQuery({
    queryKey: ['/api/cards/today', { userId, tz: timezone }],
    queryFn: async () => {
      const params = new URLSearchParams({ userId, tz: timezone });
      const response = await fetch(`/api/cards/today?${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch today\'s card');
      }
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  if (isLoading) {
    return (
      <AppLayout>
        <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 min-h-screen flex items-center justify-center">
          <div className="text-white text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
            <p>Loading share options...</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  if (error || !data?.card) {
    return (
      <AppLayout>
        <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 min-h-screen flex items-center justify-center">
          <div className="text-white text-center">
            <p>Failed to load card data</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  const card = data.card;

  const shareUrl = `${window.location.origin}/card/${data.date || localDate}`;
  const captions = getEnhancedCaption(card.id);
  const cardTitle = getCardDisplayTitle(card.id);

  const shareOptions = [
    {
      name: "Facebook",
      icon: <SiFacebook className="w-6 h-6" />,
      color: "bg-blue-600",
      action: "facebook"
    },
    {
      name: "X",
      icon: <SiX className="w-6 h-6" />,
      color: "bg-black",
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(captions.twitter)}&url=${encodeURIComponent(shareUrl)}`
    },
    {
      name: "Bluesky",
      icon: <SiBluesky className="w-6 h-6" />,
      color: "bg-blue-500",
      url: `https://bsky.app/intent/compose?text=${encodeURIComponent(`${captions.twitter}\n\n${shareUrl}`)}`
    },
    {
      name: "LinkedIn",
      icon: <SiLinkedin className="w-6 h-6" />,
      color: "bg-blue-700",
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      action: "linkedin"
    },
    {
      name: "Instagram",
      icon: <SiInstagram className="w-6 h-6" />,
      color: "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500",
      action: "instagram"
    },
    {
      name: "WhatsApp",
      icon: <SiWhatsapp className="w-6 h-6" />,
      color: "bg-green-500",
      url: `https://wa.me/?text=${encodeURIComponent(`${captions.twitter}\n\n${shareUrl}`)}`
    },
    {
      name: "Email",
      icon: <HiMail className="w-6 h-6" />,
      color: "bg-gray-600",
      action: "email"
    },
  ];

  const handleShareOption = async (option: typeof shareOptions[0]) => {
    if (option.action === "facebook") {
      // Facebook: Simple link sharing (easier for users)
      try {
        await navigator.clipboard.writeText(captions.facebook);
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank', 'noopener,noreferrer');
        toast({ 
          title: "Facebook caption copied!", 
          description: "Paste your custom message when Facebook opens!" 
        });
      } catch (error) {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank', 'noopener,noreferrer');
        toast({ 
          title: "Opening Facebook...", 
          description: "Share the link and add your custom message" 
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
  };

  const topRowOptions = shareOptions.slice(0, 3); // Facebook, X, Bluesky
  const middleRowOptions = shareOptions.slice(3, 6); // LinkedIn, Instagram, WhatsApp  
  const emailOption = shareOptions[6]; // Email

  return (
    <AppLayout>
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 min-h-screen">
        <div className="flex flex-col min-h-screen pb-24">
          {/* Header */}
          <div className="flex items-center justify-between p-4 pt-2">
            <div className="w-8"></div> {/* Spacer */}
            <h1 className="text-xl font-bold text-white">Share this card</h1>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate('/')}
              className="text-white hover:bg-white/10 text-sm px-3 py-1"
              data-testid="button-home"
            >
              <img 
                src={logoImage} 
                alt="Democracy Wins!" 
                className="w-4 h-4 mr-1 brightness-0 invert"
              />
              HOME
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 pt-2">
            {/* First Row - 3 icons */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {topRowOptions.map((option) => (
                <Button
                  key={option.name}
                  variant="ghost"
                  className="flex flex-col items-center space-y-3 p-6 h-auto hover:bg-white/10 rounded-2xl transition-colors"
                  onClick={() => handleShareOption(option)}
                  data-testid={`button-share-${option.name.toLowerCase().replace(/[^a-z]/g, '')}`}
                >
                  <div className={`w-16 h-16 ${option.color} rounded-2xl flex items-center justify-center text-white shadow-xl`}>
                    {option.icon}
                  </div>
                  <span className="text-sm font-medium text-white text-center">{option.name}</span>
                </Button>
              ))}
            </div>

            {/* Second Row - 3 icons */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {middleRowOptions.map((option) => {
                const ButtonComponent = (
                  <Button
                    key={option.name}
                    variant="ghost"
                    className="flex flex-col items-center space-y-3 p-6 h-auto hover:bg-white/10 rounded-2xl transition-colors"
                    onClick={() => handleShareOption(option)}
                    data-testid={`button-share-${option.name.toLowerCase().replace(/[^a-z]/g, '')}`}
                  >
                    <div className={`w-16 h-16 ${option.color} rounded-2xl flex items-center justify-center text-white shadow-xl`}>
                      {option.icon}
                    </div>
                    <span className="text-sm font-medium text-white text-center">{option.name}</span>
                  </Button>
                );

                // Add tooltip specifically for LinkedIn
                if (option.name === "LinkedIn") {
                  return (
                    <Tooltip key={option.name}>
                      <TooltipTrigger asChild>
                        {ButtonComponent}
                      </TooltipTrigger>
                      <TooltipContent className="bg-blue-800 text-white border-blue-600 max-w-[200px]">
                        <p className="text-xs">Click to share + paste for starter caption!</p>
                      </TooltipContent>
                    </Tooltip>
                  );
                }

                return ButtonComponent;
              })}
            </div>

            {/* Third Row - Email + Pro Tip */}
            <div className="flex items-center justify-start gap-8">
              <Button
                variant="ghost"
                className="flex flex-col items-center space-y-3 p-6 h-auto hover:bg-white/10 rounded-2xl transition-colors"
                onClick={() => handleShareOption(emailOption)}
                data-testid={`button-share-email`}
              >
                <div className={`w-16 h-16 ${emailOption.color} rounded-2xl flex items-center justify-center text-white shadow-xl`}>
                  {emailOption.icon}
                </div>
                <span className="text-sm font-medium text-white text-center">{emailOption.name}</span>
              </Button>

              {/* Pro Tip */}
              <div className="flex-1 pl-4">
                <p className="text-sm text-white">
                  💡 <strong>Pro tip:</strong> Each platform gets a customized message for maximum engagement! Sharing helps multiply our efforts together!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}