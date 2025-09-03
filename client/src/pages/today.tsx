import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/AppLayout";
import { CardToday } from "@/components/CardToday";
import { getUserId } from "@/lib/user-tracking";
import { getLocalDateString, getTimezone } from "@/lib/time";
import { Loader2 } from "lucide-react";

export default function Today() {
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

  return (
    <AppLayout>
      {isLoading ? (
        <div className="py-12 text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Loading today's action...</p>
        </div>
      ) : error ? (
        <div className="py-12 text-center">
          <p className="text-destructive">Failed to load today's card</p>
        </div>
      ) : (
        <CardToday card={data?.card || null} date={data?.date || localDate} />
      )}
    </AppLayout>
  );
}
