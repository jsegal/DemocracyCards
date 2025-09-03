import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/AppLayout";
import { ResourceList } from "@/components/ResourceList";
import { Loader2, BookOpen } from "lucide-react";

export default function Resources() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['/api/resources'],
  });

  return (
    <AppLayout>
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Democracy Resources</h2>
            <p className="text-muted-foreground">
              Essential tools and organizations to strengthen democracy
            </p>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground">Loading resources...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-destructive">Failed to load resources</p>
            </div>
          ) : (
            <ResourceList resources={data?.resources || []} />
          )}
        </div>
      </section>
    </AppLayout>
  );
}
