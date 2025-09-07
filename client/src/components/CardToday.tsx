import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Share, Download, Copy, Link as LinkIcon, Vote } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShareMenu } from "./ShareMenu";
import { ConfettiBurst } from "./ConfettiBurst";
import { useToast } from "@/hooks/use-toast";
import { formatDisplayDate } from "@/lib/time";
import { hasSeenTodaysCard, markTodaysCardSeen } from "@/lib/user-tracking";
import type { Card } from "@shared/schema";

// Mapping of card IDs to friendly display titles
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
    // Add more as needed
  };
  
  return cardTitles[cardId] || 'Democracy Action';
};

// Enhanced caption generation for social media sharing
const getEnhancedCaption = (cardId: string, cardTitle: string): { short: string; long: string; instagram: string } => {
  const actionTitle = getCardDisplayTitle(cardId);
  
  const captions = {
    'card-7': {
      short: `🤝 Community Outreach: Small actions, big impact! Every conversation strengthens democracy. Join thousands taking daily action! #DemocracyWins #CommunityAction`,
      long: `🤝 Today's democracy action: Community Outreach!\n\nEvery conversation with a neighbor, every community meeting attended, every local connection made strengthens our democratic foundation. When we engage with our communities, we build the trust and understanding that democracy needs to thrive.\n\n✨ What small step will you take today to connect with your community?\n\nGet your daily democracy action at DemocracyWins.app 💪\n\n#DemocracyWins #CommunityAction #CivicEngagement #LocalDemocracy`,
      instagram: `🤝 Community Outreach Day!\n\nEvery conversation matters. Every connection counts. When we engage with our communities, we strengthen democracy from the ground up.\n\n✨ Your challenge: Reach out to one neighbor today\n\n💪 Join thousands taking daily democracy actions\n\n#DemocracyWins #CommunityAction #CivicEngagement #LocalDemocracy #Vote #Democracy #CommunityBuilding #Hope`
    },
    'card-8': {
      short: `✨ Spread Hope! In challenging times, hope is our greatest tool for change. Be the light someone needs today! #DemocracyWins #SpreadHope`,
      long: `✨ Today's democracy action: Spread Hope!\n\nIn times of uncertainty, hope becomes our most powerful tool for democratic change. When we share hope, we remind others that their voice matters, their vote counts, and their actions can create positive change.\n\n🌟 How will you spread hope in your community today?\n\nGet your daily democracy action at DemocracyWins.app 💪\n\n#DemocracyWins #SpreadHope #CivicEngagement #Democracy #Hope #PositiveChange`,
      instagram: `✨ Spread Hope Challenge!\n\nYour hope can change someone's day. Your encouragement can inspire action. Your positivity can strengthen democracy.\n\n🌟 Today's mission: Be the hope someone needs\n\n💪 Small actions, massive impact\n\n#DemocracyWins #SpreadHope #CivicEngagement #Democracy #Hope #PositiveChange #Vote #Inspiration`
    },
    'card-12': {
      short: `🗳️ Voter Registration! Every registered voter strengthens democracy. Help someone register today - it takes just minutes! #DemocracyWins #Vote`,
      long: `🗳️ Today's democracy action: Voter Registration!\n\nEvery person who registers to vote strengthens our democratic foundation. When we help others register, we're not just adding names to voter rolls - we're expanding the circle of civic participation and ensuring every voice can be heard.\n\n📋 Challenge: Help one person check their registration status today\n\nGet your daily democracy action at DemocracyWins.app 💪\n\n#DemocracyWins #Vote #VoterRegistration #CivicEngagement #Democracy #YourVoteMatters`,
      instagram: `🗳️ Voter Registration Day!\n\nEvery registered voter = a stronger democracy\nEvery conversation = potential change\nEvery action = hope in motion\n\n📋 Your mission: Help someone register to vote\n\n💪 Democracy wins when we all participate\n\n#DemocracyWins #Vote #VoterRegistration #CivicEngagement #Democracy #YourVoteMatters #GetOutTheVote #VoterRights`
    },
    'card-15': {
      short: `🏛️ Local Elections matter! School boards, city councils, mayors - these decisions shape your daily life. Get involved locally! #DemocracyWins #LocalVote`,
      long: `🏛️ Today's democracy action: Focus on Local Elections!\n\nWhile national politics get attention, local elections often have the biggest impact on your daily life. Your school board shapes education, your city council affects traffic and safety, your mayor influences economic development.\n\n🗳️ Challenge: Research one local race or attend one local meeting\n\nGet your daily democracy action at DemocracyWins.app 💪\n\n#DemocracyWins #LocalVote #CivicEngagement #LocalElections #CommunityPolitics #Vote`,
      instagram: `🏛️ Local Elections = Real Impact\n\nSchool boards shape education\nCity councils improve neighborhoods\nMayors drive economic growth\n\n🗳️ Your local vote matters most\n\n💪 Democracy starts in your backyard\n\n#DemocracyWins #LocalVote #CivicEngagement #LocalElections #CommunityPolitics #Vote #LocalPolitics #MakeADifference`
    },
    'card-19': {
      short: `📚 Civic Education! Understanding how government works empowers you to make it work better. Knowledge is democratic power! #DemocracyWins #CivicEducation`,
      long: `📚 Today's democracy action: Civic Education!\n\nUnderstanding how government works - from local city councils to federal agencies - empowers you to engage more effectively. When citizens are informed, democracy is stronger.\n\n🧠 Challenge: Learn about one government process today\n\nGet your daily democracy action at DemocracyWins.app 💪\n\n#DemocracyWins #CivicEducation #KnowledgeIsPower #CivicEngagement #Democracy #InformedCitizen`,
      instagram: `📚 Civic Education Power!\n\nKnowledge = Democratic strength\nUnderstanding = Better participation\nEducation = Effective action\n\n🧠 Challenge: Learn something new about government\n\n💪 Informed citizens build stronger democracy\n\n#DemocracyWins #CivicEducation #KnowledgeIsPower #CivicEngagement #Democracy #InformedCitizen #Learning #Empowerment`
    },
    'card-23': {
      short: `🎤 Town Hall Meetings! Your voice, your community, your democracy in action. Show up, speak up, make democracy work! #DemocracyWins #TownHall`,
      long: `🎤 Today's democracy action: Attend a Town Hall Meeting!\n\nTown halls are democracy in its purest form - citizens gathering to discuss, debate, and decide on issues that affect their community. Your presence and voice matter.\n\n🗣️ Challenge: Find and attend one local meeting this month\n\nGet your daily democracy action at DemocracyWins.app 💪\n\n#DemocracyWins #TownHall #CivicEngagement #LocalDemocracy #YourVoiceMatters #CommunityAction`,
      instagram: `🎤 Town Hall Power!\n\nYour voice + Your community = Real change\n\nDemocracy isn't just voting - it's participating, speaking up, showing up.\n\n🗣️ Challenge: Attend a local meeting\n\n💪 Democracy works when we work it\n\n#DemocracyWins #TownHall #CivicEngagement #LocalDemocracy #YourVoiceMatters #CommunityAction #Participate #MakeADifference`
    },
    'card-25': {
      short: `🇺🇸 Make Democracy Win! Every action, every vote, every conversation moves us toward a more perfect union. Let's do this together! #DemocracyWins`,
      long: `🇺🇸 Today's democracy action: Make Democracy Win!\n\nDemocracy isn't a spectator sport - it requires all of us to participate, engage, and work toward a more perfect union. Every action you take, no matter how small, contributes to a stronger democratic society.\n\n⭐ Challenge: Take one action today that strengthens democracy\n\nGet your daily democracy action at DemocracyWins.app 💪\n\n#DemocracyWins #CivicAction #StrongerTogether #Democracy #YourActionMatters`,
      instagram: `🇺🇸 Make Democracy Win!\n\nEvery action counts\nEvery voice matters\nEvery person makes a difference\n\n⭐ Today's mission: Strengthen democracy\n\n💪 Together we build a more perfect union\n\n#DemocracyWins #CivicAction #StrongerTogether #Democracy #YourActionMatters #United #Hope #Progress`
    },
    'card-31': {
      short: `🙌 Volunteer Action! Democracy thrives when citizens step up to serve their communities. Your time and energy make the difference! #DemocracyWins #Volunteer`,
      long: `🙌 Today's democracy action: Take Volunteer Action!\n\nVolunteering is civic engagement in action. Whether it's helping with elections, community clean-up, or local nonprofits, your volunteer efforts strengthen the social fabric that democracy depends on.\n\n🌟 Challenge: Find one volunteer opportunity in your community\n\nGet your daily democracy action at DemocracyWins.app 💪\n\n#DemocracyWins #Volunteer #CivicEngagement #CommunityService #MakeADifference #Democracy`,
      instagram: `🙌 Volunteer Power!\n\nYour time = Community strength\nYour service = Democratic action\nYour effort = Real change\n\n🌟 Challenge: Volunteer in your community\n\n💪 Democracy thrives when we serve together\n\n#DemocracyWins #Volunteer #CivicEngagement #CommunityService #MakeADifference #Democracy #Service #Community`
    }
  };
  
  const defaultCaption = {
    short: `💪 Democracy Action: ${actionTitle}! Every small action strengthens our democracy. Join thousands taking daily action! #DemocracyWins #CivicAction`,
    long: `💪 Today's democracy action: ${actionTitle}!\n\nEvery action we take to strengthen our democratic institutions matters. When we engage with our communities and participate in civic life, we build a stronger democracy for everyone.\n\n✨ What action will you take today?\n\nGet your daily democracy action at DemocracyWins.app 💪\n\n#DemocracyWins #CivicAction #Democracy #YourActionMatters`,
    instagram: `💪 ${actionTitle} Challenge!\n\nSmall actions create big change\nYour participation strengthens democracy\nTogether we make a difference\n\n✨ Take action today\n\n#DemocracyWins #CivicAction #Democracy #YourActionMatters #MakeADifference #Hope`
  };
  
  return captions[cardId as keyof typeof captions] || defaultCaption;
};

// Get card image as File object for sharing
const getCardImageFile = async (card: Card): Promise<File | null> => {
  try {
    const response = await fetch(`/cards/${card.filename}`);
    if (!response.ok) return null;
    
    const blob = await response.blob();
    const file = new File([blob], `democracy-card-${card.id}.png`, {
      type: 'image/png',
      lastModified: Date.now()
    });
    
    return file;
  } catch (error) {
    console.error('Failed to fetch card image for sharing:', error);
    return null;
  }
};

interface CardTodayProps {
  card: Card | null;
  date: string;
}

export function CardToday({ card, date }: CardTodayProps) {
  const [showShare, setShowShare] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (card && !hasSeenTodaysCard()) {
      setShowConfetti(true);
      markTodaysCardSeen();
    }
  }, [card]);

  const handleShare = async () => {
    if (!card) return;

    const captions = getEnhancedCaption(card.id, getCardDisplayTitle(card.id));
    const cardImage = await getCardImageFile(card);
    
    const shareData = {
      title: `Democracy Wins! - ${getCardDisplayTitle(card.id)}`,
      text: captions.short,
      url: window.location.href,
      ...(cardImage && { files: [cardImage] })
    };

    // Check if we can share with files (images)
    const canShareWithFiles = navigator.share && navigator.canShare && cardImage && navigator.canShare(shareData);
    const canShareBasic = navigator.share && navigator.canShare && navigator.canShare({ 
      title: shareData.title, 
      text: shareData.text, 
      url: shareData.url 
    });

    if (canShareWithFiles) {
      try {
        await navigator.share(shareData);
        toast({ title: "Card shared with image!", description: "Thanks for spreading democracy!" });
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          setShowShare(true);
        }
      }
    } else if (canShareBasic) {
      try {
        await navigator.share({ 
          title: shareData.title, 
          text: shareData.text, 
          url: shareData.url 
        });
        toast({ title: "Card shared!", description: "Thanks for spreading democracy! (Tip: Try our enhanced sharing options for images)" });
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          setShowShare(true);
        }
      }
    } else {
      setShowShare(true);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast({ title: "Link copied!", description: "Permalink copied to clipboard" });
    } catch (error) {
      toast({ 
        title: "Copy failed", 
        description: "Please copy the URL manually",
        variant: "destructive" 
      });
    }
  };

  const handleDownload = () => {
    if (!card) return;
    
    const currentUrl = window.location.origin;
    const link = document.createElement('a');
    link.href = `/api/cards/${card.id}/branded-download?appUrl=${encodeURIComponent(currentUrl)}`;
    link.download = `democracy-card-${card.filename}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({ 
      title: "Branded card downloading!", 
      description: "Card includes QR code to share your app" 
    });
  };

  const handleCopyCaption = async () => {
    if (!card) return;
    
    const captions = getEnhancedCaption(card.id, getCardDisplayTitle(card.id));
    const captionText = `${captions.long}\n\n🔗 ${window.location.href}`;
    
    try {
      await navigator.clipboard.writeText(captionText);
      toast({ title: "Enhanced caption copied!", description: "Inspiring message ready for social media!" });
    } catch (error) {
      toast({ 
        title: "Copy failed", 
        description: "Please copy the caption manually",
        variant: "destructive" 
      });
    }
  };
  
  const handleCopyInstagramPost = async () => {
    if (!card) return;
    
    const captions = getEnhancedCaption(card.id, getCardDisplayTitle(card.id));
    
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
  };

  if (!card) {
    return (
      <section className="py-6 px-4">
        <div className="container mx-auto max-w-md">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">Today's Action</h2>
            <p className="text-muted-foreground mb-6">{formatDisplayDate(date)}</p>
            
            <div className="bg-card rounded-2xl card-shadow p-8 text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Vote className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">
                No cards available
              </h3>
              <p className="text-muted-foreground text-sm">
                Check back later for your daily democracy action!
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-6 px-4">
      <div className="container mx-auto max-w-md">
        {/* Confetti container */}
        <div className="relative mb-6">
          {showConfetti && <ConfettiBurst onComplete={() => setShowConfetti(false)} />}
          
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8, 
              ease: [0.16, 1, 0.3, 1]
            }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-2">Today's Action</h2>
            <p className="text-muted-foreground mb-6">{formatDisplayDate(date)}</p>
          </motion.div>
        </div>

        {/* Card Display with Image Flip Animation */}
        <motion.div 
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.6, 
            delay: 0.2,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          <div className="bg-card rounded-2xl card-shadow overflow-hidden">
            {/* Image Area with Flip Animation */}
            <div 
              className="relative w-full flex justify-center"
              style={{ perspective: "1000px" }}
            >
              <motion.div 
                className="relative w-full flex justify-center"
                style={{ transformStyle: "preserve-3d" }}
                initial={{ rotateY: 180 }}
                animate={{ rotateY: 0 }}
                transition={{ 
                  duration: 1.2, 
                  delay: 2.0,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                {/* Card Image Front */}
                <div 
                  className="w-full flex justify-center"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <img 
                    src={`/cards/${card.filename}`}
                    alt={card.alt}
                    className="w-full h-auto object-contain max-w-[303px]"
                    data-testid="img-today-card"
                  />
                </div>

                {/* Card Image Back */}
                <div 
                  className="absolute inset-0 bg-blue-800 flex flex-col items-center justify-center text-white border-2 border-black rounded-lg mx-auto"
                  style={{ 
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    width: "303px",
                    height: "421px",
                    left: "50%",
                    marginLeft: "-151.5px",
                    top: "0"
                  }}
                >
                  <div className="text-center p-6 h-full flex flex-col justify-between">
                    {/* Top Section */}
                    <div className="flex-1 flex flex-col justify-center">
                      <h3 className="text-2xl font-bold mb-6 text-white">Democracy Wins!</h3>
                      
                      {/* Government Building Icon */}
                      <div className="mb-6">
                        <svg 
                          className="w-20 h-20 mx-auto text-white" 
                          fill="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 1L3 9v2h18V9l-9-8zM5 12v9h3v-6h8v6h3v-9H5zm7 7v-4h-4v4h4z"/>
                          <circle cx="6" cy="20" r="1"/>
                          <circle cx="9" cy="20" r="1"/>
                          <circle cx="15" cy="20" r="1"/>
                          <circle cx="18" cy="20" r="1"/>
                        </svg>
                      </div>
                      
                      <h4 className="text-lg font-semibold mb-1 text-white leading-tight">
                        Daily Ideas To Help<br/>Save Our Country
                      </h4>
                    </div>
                    
                    {/* Bottom Date */}
                    <div className="text-sm opacity-90 text-white">
                      {formatDisplayDate(date)}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Static Text Content Below */}
            {(card.title || card.alt) && (
              <motion.div 
                className="p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.1,
                  ease: "easeOut"
                }}
              >
                <h3 className="text-xl font-semibold text-card-foreground mb-2" data-testid="text-card-title">
                  {getCardDisplayTitle(card.id)}
                </h3>
                <p className="text-muted-foreground text-sm" data-testid="text-card-description">
                  Take action to strengthen democracy today
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Share Actions */}
        <motion.div 
          className="mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.6, 
            delay: 0.8,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          {/* Featured Share Button */}
          <div className="mb-6">
            <Button 
              onClick={handleShare}
              size="lg"
              className="w-full py-5 text-lg font-bold relative overflow-hidden transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: 'linear-gradient(145deg, #3b82f6 0%, #1d4ed8 50%, #1e40af 100%)',
                boxShadow: '0 8px 25px -5px rgba(59, 130, 246, 0.5), 0 4px 6px -2px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2), inset 0 -1px 0 rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 12px 35px -5px rgba(59, 130, 246, 0.6), 0 6px 10px -2px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.3), inset 0 -1px 0 rgba(0, 0, 0, 0.15)';
                e.currentTarget.style.background = 'linear-gradient(145deg, #2563eb 0%, #1d4ed8 50%, #1e3a8a 100%)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 25px -5px rgba(59, 130, 246, 0.5), 0 4px 6px -2px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2), inset 0 -1px 0 rgba(0, 0, 0, 0.1)';
                e.currentTarget.style.background = 'linear-gradient(145deg, #3b82f6 0%, #1d4ed8 50%, #1e40af 100%)';
              }}
              data-testid="button-share"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-white/20 opacity-50 rounded-md"></div>
              <Share className="w-6 h-6 mr-3 drop-shadow-sm" />
              <span className="drop-shadow-sm">Share This Action</span>
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <Button 
              variant="secondary"
              onClick={handleDownload}
              className="flex items-center justify-center space-x-2"
              data-testid="button-download"
            >
              <Download className="w-5 h-5" />
              <span>Download Image</span>
            </Button>
            
            <Button 
              variant="outline"
              onClick={handleCopyInstagramPost}
              className="flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-300/20 hover:from-purple-500/20 hover:to-pink-500/20"
              data-testid="button-copy-instagram"
            >
              <span className="text-lg">📷</span>
              <span>Instagram Post</span>
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline"
              onClick={handleCopyCaption}
              className="flex items-center justify-center space-x-2"
              data-testid="button-copy-caption"
            >
              <Copy className="w-4 h-4" />
              <span>Copy Full Post</span>
            </Button>
            
            <Button 
              variant="outline"
              onClick={handleCopyLink}
              className="flex items-center justify-center space-x-2"
              data-testid="button-copy-link"
            >
              <LinkIcon className="w-4 h-4" />
              <span>Copy Link</span>
            </Button>
          </div>
        </motion.div>

        {/* Archive Link */}
        <motion.div 
          className="mt-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.6, 
            delay: 1.0,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          <Link 
            href="/archive"
            className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors"
            data-testid="link-archive"
          >
            <span className="font-medium">See Past Cards</span>
            <span className="text-sm">→</span>
          </Link>
        </motion.div>

        {/* Share Menu Overlay */}
        {showShare && (
          <ShareMenu 
            card={card}
            onClose={() => setShowShare(false)}
          />
        )}
      </div>
    </section>
  );
}
