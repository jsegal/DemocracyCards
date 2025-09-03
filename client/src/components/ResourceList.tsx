import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import type { Resource } from "@shared/schema";

interface ResourceListProps {
  resources: Resource[];
}

export function ResourceList({ resources }: ResourceListProps) {
  const handleResourceClick = async (resource: Resource) => {
    try {
      // Track outbound click
      await apiRequest('POST', '/api/track/outbound', {
        resourceId: resource.id,
        url: resource.url,
      });
    } catch (error) {
      console.error('Failed to track outbound click:', error);
    }
    
    // Open in new tab
    window.open(resource.url, '_blank', 'noopener,noreferrer');
  };

  if (resources.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <ExternalLink className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No resources available
        </h3>
        <p className="text-muted-foreground text-sm">
          Check back later for democracy resources!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {resources.map((resource) => (
        <div 
          key={resource.id} 
          className="bg-card rounded-xl p-6 card-shadow border border-border hover:border-primary/50 transition-colors"
          data-testid={`resource-${resource.id}`}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <Button
                variant="ghost"
                className="h-auto p-0 mb-2 text-left justify-start"
                onClick={() => handleResourceClick(resource)}
                data-testid={`button-resource-${resource.id}`}
              >
                <h3 className="font-semibold text-card-foreground flex items-center">
                  <span>{resource.label}</span>
                  <ExternalLink className="w-4 h-4 ml-2 text-muted-foreground" />
                </h3>
              </Button>
              
              <p className="text-muted-foreground text-sm mb-3" data-testid={`text-description-${resource.id}`}>
                {resource.description}
              </p>
              
              {resource.tags && resource.tags.length > 0 && (
                <div className="flex items-center space-x-2 flex-wrap">
                  {resource.tags.map((tag) => (
                    <Badge 
                      key={tag} 
                      variant="secondary" 
                      className="text-xs"
                      data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
