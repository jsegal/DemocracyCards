import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { getCardHistory } from "@/lib/user-tracking";
import { formatDisplayDate } from "@/lib/time";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { History } from "lucide-react";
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
    'card-31': 'Volunteer Action',
    // Add more as needed
  };
  
  return cardTitles[cardId] || 'Democracy Action';
};

export default function Archive() {
  const [cardHistory, setCardHistory] = useState<Array<{ date: string; cardId: string }>>([]);
  const [cards, setCards] = useState<Record<string, Card>>({});

  useEffect(() => {
    const history = getCardHistory();
    setCardHistory(history);
    
    // Fetch card details for each seen card
    history.forEach(async ({ cardId }) => {
      if (!cards[cardId]) {
        try {
          const response = await fetch(`/api/cards/${cardId}`);
          if (response.ok) {
            const data = await response.json();
            setCards(prev => ({ ...prev, [cardId]: data.card }));
          }
        } catch (error) {
          console.error('Failed to fetch card:', cardId, error);
        }
      }
    });
  }, []);

  if (cardHistory.length === 0) {
    return (
      <AppLayout>
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-md text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <History className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-4">No Cards Yet</h2>
            <p className="text-muted-foreground mb-6">
              You haven't viewed any democracy cards yet. Check out today's card to get started!
            </p>
            <Link href="/">
              <a>
                <Button data-testid="button-view-today">
                  View Today's Card
                </Button>
              </a>
            </Link>
          </div>
        </section>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <section className="py-8 px-4 bg-muted/30 min-h-screen">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Your Past Cards</h2>
            <span className="text-sm text-muted-foreground" data-testid="text-card-count">
              {cardHistory.length} cards viewed
            </span>
          </div>

          <div className="space-y-4 max-w-md mx-auto">
            {cardHistory.map(({ date, cardId }, index) => {
              const card = cards[cardId];
              const cardTitle = getCardDisplayTitle(cardId);
              
              return (
                <motion.div
                  key={`${date}-${cardId}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  data-testid={`card-archive-${cardId}`}
                >
                  <Link href={`/card/${date}`}>
                    <a className="block bg-card rounded-xl overflow-hidden card-shadow hover:scale-105 transition-transform duration-200">
                      {card ? (
                        <div className="flex items-center p-4 space-x-4">
                          <img 
                            src={`/cards/${card.filename}`}
                            alt={card.alt}
                            className="w-24 h-32 object-contain flex-shrink-0 rounded-lg border border-gray-200"
                            data-testid={`img-archive-${cardId}`}
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-lg text-card-foreground mb-2 truncate" data-testid={`title-archive-${cardId}`}>
                              {cardTitle}
                            </h4>
                            <p className="text-sm text-muted-foreground mb-1" data-testid={`date-archive-${cardId}`}>
                              {formatDisplayDate(date)}
                            </p>
                            <p className="text-xs text-muted-foreground/75">
                              Tap to view full card
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center p-4 space-x-4">
                          <div className="w-24 h-32 bg-muted animate-pulse rounded-lg"></div>
                          <div className="flex-1">
                            <div className="h-4 bg-muted animate-pulse rounded mb-2"></div>
                            <div className="h-3 bg-muted animate-pulse rounded w-2/3"></div>
                          </div>
                        </div>
                      )}
                    </a>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link href="/">
              <a>
                <Button variant="outline" data-testid="button-back-today">
                  Back to Today's Card
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
