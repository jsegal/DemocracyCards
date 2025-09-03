import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Card } from "@shared/schema";

interface ShareMenuProps {
  card: Card;
  onClose: () => void;
}

export function ShareMenu({ card, onClose }: ShareMenuProps) {
  const { toast } = useToast();

  const shareUrl = window.location.href;
  const shareText = `Today's #DemocracyWins action: ${card.title || card.filename}. Do one small thing to strengthen democracy. 💪`;

  const shareOptions = [
    {
      name: "Facebook",
      icon: "📘",
      color: "bg-blue-500",
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: "X (Twitter)",
      icon: "𝕏",
      color: "bg-gray-900",
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: "Bluesky",
      icon: "🦋",
      color: "bg-blue-600",
      url: `https://bsky.app/intent/compose?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
    },
    {
      name: "Instagram",
      icon: "📷",
      color: "bg-gradient-to-br from-purple-500 to-pink-500",
      action: "copy", // Special handling for Instagram
    },
  ];

  const handleShareOption = async (option: typeof shareOptions[0]) => {
    if (option.action === "copy") {
      // Special handling for Instagram - copy caption
      const caption = `${shareText}\n\n#Vote #CivicAction #Democracy\n\n💡 Tip: Download the image and share it with this caption on Instagram!`;
      
      try {
        await navigator.clipboard.writeText(caption);
        toast({ 
          title: "Caption copied!", 
          description: "Download the image and paste this caption on Instagram" 
        });
      } catch (error) {
        toast({ 
          title: "Copy failed", 
          description: "Please copy the caption manually",
          variant: "destructive" 
        });
      }
    } else if (option.url) {
      window.open(option.url, '_blank', 'noopener,noreferrer');
      toast({ title: "Opening share window...", description: `Sharing to ${option.name}` });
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
          
          <div className="grid grid-cols-4 gap-4 mb-6">
            {shareOptions.map((option) => (
              <Button
                key={option.name}
                variant="ghost"
                className="flex flex-col items-center space-y-2 p-3 h-auto"
                onClick={() => handleShareOption(option)}
                data-testid={`button-share-${option.name.toLowerCase().replace(/[^a-z]/g, '')}`}
              >
                <div className={`w-12 h-12 ${option.color} rounded-xl flex items-center justify-center text-white text-lg`}>
                  {option.icon}
                </div>
                <span className="text-xs text-muted-foreground">{option.name}</span>
              </Button>
            ))}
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
