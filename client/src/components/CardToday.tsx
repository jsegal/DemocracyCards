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

    const shareData = {
      title: `Democracy Wins! - ${card.title || card.filename}`,
      text: `Today's #DemocracyWins action: ${card.title || card.filename}. Do one small thing to strengthen democracy. 💪`,
      url: window.location.href,
    };

    if (navigator.share && navigator.canShare?.(shareData)) {
      try {
        await navigator.share(shareData);
        toast({ title: "Card shared!", description: "Thanks for spreading democracy!" });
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
    
    const caption = `Today's #DemocracyWins action: ${card.title || card.filename}.\nDo one small thing to strengthen democracy. 💪\n${window.location.href}\n#Vote #CivicAction #Democracy`;
    
    try {
      await navigator.clipboard.writeText(caption);
      toast({ title: "Caption copied!", description: "Ready to paste on social media" });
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
              <span>Download Branded</span>
            </Button>
            
            <Button 
              variant="outline"
              onClick={handleCopyCaption}
              className="flex items-center justify-center space-x-2"
              data-testid="button-copy-caption"
            >
              <Copy className="w-4 h-4" />
              <span>Copy Caption</span>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 gap-3">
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
