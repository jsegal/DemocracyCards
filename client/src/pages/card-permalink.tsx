import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Helmet } from "react-helmet-async";
import { AppLayout } from "@/components/AppLayout";
import { CardToday } from "@/components/CardToday";
import { getUserId } from "@/lib/user-tracking";
import { getTimezone } from "@/lib/time";
import { Loader2 } from "lucide-react";

export default function CardPermalink() {
  const [match, params] = useRoute<{ date: string }>("/card/:date");
  const [matchById, paramsById] = useRoute<{ id: string }>("/card/id/:id");
  
  // Scroll to top when component mounts or route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.date, paramsById?.id]);
  
  const userId = getUserId();
  const timezone = getTimezone();
  const date = params?.date;
  const cardId = matchById ? paramsById?.id : null;

  // Fetch card by date or ID
  const { data, isLoading, error } = useQuery({
    queryKey: cardId 
      ? ['/api/cards', cardId]
      : ['/api/cards/today', { userId, tz: timezone, date }],
    queryFn: async () => {
      if (cardId) {
        const response = await fetch(`/api/cards/${cardId}`);
        if (!response.ok) throw new Error('Card not found');
        return response.json();
      } else {
        const params = new URLSearchParams({ 
          userId, 
          tz: timezone,
          ...(date && { date })
        });
        const response = await fetch(`/api/cards/today?${params}`);
        if (!response.ok) throw new Error('Card not found');
        return response.json();
      }
    },
    enabled: !!(date || cardId),
  });

  if (!match && !matchById) {
    return <div>Invalid route</div>;
  }

  // Get current URL for og:url
  const currentUrl = window.location.href;
  
  // Generate card-specific data for meta tags
  const card = data?.card;
  const cardDate = date || data?.date || new Date().toISOString().split('T')[0];
  const cardTitle = card?.title || `Democracy Action Card - ${cardDate}`;
  const cardDescription = card?.alt || "Today's civic engagement action to strengthen our democracy. Small actions that make a big difference!";
  const cardImageUrl = card ? `${window.location.origin}/cards/${card.filename}` : `${window.location.origin}/manifest.json`; // fallback to manifest
  
  return (
    <>
      <Helmet>
        <title>{cardTitle} | Democracy Wins!</title>
        <meta name="description" content={cardDescription} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={cardTitle} />
        <meta property="og:description" content={cardDescription} />
        <meta property="og:image" content={cardImageUrl} />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:site_name" content="Democracy Wins!" />
        <meta property="og:image:width" content="800" />
        <meta property="og:image:height" content="600" />
        <meta property="og:image:type" content="image/png" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={cardTitle} />
        <meta name="twitter:description" content={cardDescription} />
        <meta name="twitter:image" content={cardImageUrl} />
      </Helmet>
      
      <AppLayout>
        {isLoading ? (
          <div className="py-12 text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-muted-foreground">Loading card...</p>
          </div>
        ) : error ? (
          <div className="py-12 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Card Not Found</h2>
            <p className="text-muted-foreground mb-6">
              The card you're looking for doesn't exist or isn't available yet.
            </p>
            <a href="/" className="text-primary hover:underline">
              View Today's Card
            </a>
          </div>
        ) : (
          <CardToday 
            card={data?.card || null} 
            date={cardDate} 
          />
        )}
      </AppLayout>
    </>
  );
}
