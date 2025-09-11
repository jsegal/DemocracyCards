import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/AppLayout";
import { ResourceList } from "@/components/ResourceList";
import { ResourcesHeroIcon } from "@/components/ResourcesHeroIcon";
import { Loader2 } from "lucide-react";
import type { Resource } from "@shared/schema";

export default function Resources() {
  const { data, isLoading, error } = useQuery<{ resources: Resource[] }>({
    queryKey: ['/api/resources'],
  });

  return (
    <AppLayout>
      <section className="py-4 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <ResourcesHeroIcon 
                size="w-8 h-8" 
                withBackdrop={false}
              />
              <h2 className="text-2xl font-medium text-foreground">Democracy Resources</h2>
            </div>
            <p className="text-white font-medium text-lg">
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
