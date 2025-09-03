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

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {cardHistory.map(({ date, cardId }, index) => {
              const card = cards[cardId];
              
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
                        <>
                          <img 
                            src={`/cards/${card.filename}`}
                            alt={card.alt}
                            className="w-full h-32 object-cover"
                            data-testid={`img-archive-${cardId}`}
                          />
                          <div className="p-3">
                            <h4 className="font-medium text-sm text-card-foreground mb-1" data-testid={`title-archive-${cardId}`}>
                              {card.title || card.alt}
                            </h4>
                            <p className="text-xs text-muted-foreground" data-testid={`date-archive-${cardId}`}>
                              {formatDisplayDate(date)}
                            </p>
                          </div>
                        </>
                      ) : (
                        <div className="w-full h-32 bg-muted animate-pulse"></div>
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
