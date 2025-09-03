import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit, Trash2, GripVertical, ExternalLink } from "lucide-react";
import type { Resource } from "@shared/schema";

interface ResourceTableProps {
  resources: Resource[];
  onEdit: (resource: Resource) => void;
  onDelete: (id: string) => void;
  onReorder: (resourceIds: string[]) => void;
}

export function ResourceTable({ resources, onEdit, onDelete, onReorder }: ResourceTableProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null);

  if (resources.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <ExternalLink className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No resources added
        </h3>
        <p className="text-muted-foreground text-sm">
          Add your first democracy resource link
        </p>
      </div>
    );
  }

  const handleDragStart = (e: React.DragEvent, resourceId: string) => {
    setDraggedId(resourceId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    
    if (!draggedId || draggedId === targetId) return;

    const newOrder = [...resources];
    const draggedIndex = newOrder.findIndex(r => r.id === draggedId);
    const targetIndex = newOrder.findIndex(r => r.id === targetId);
    
    const [draggedItem] = newOrder.splice(draggedIndex, 1);
    newOrder.splice(targetIndex, 0, draggedItem);
    
    const resourceIds = newOrder.map(r => r.id);
    onReorder(resourceIds);
    
    setDraggedId(null);
  };

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]">Order</TableHead>
            <TableHead>Resource</TableHead>
            <TableHead>URL</TableHead>
            <TableHead>Tags</TableHead>
            <TableHead className="w-[100px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {resources.map((resource) => (
            <TableRow 
              key={resource.id}
              draggable
              onDragStart={(e) => handleDragStart(e, resource.id)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, resource.id)}
              className={draggedId === resource.id ? 'opacity-50' : ''}
              data-testid={`row-resource-${resource.id}`}
            >
              <TableCell>
                <Button variant="ghost" size="sm" className="cursor-grab">
                  <GripVertical className="w-4 h-4" />
                </Button>
              </TableCell>
              
              <TableCell>
                <div>
                  <p className="font-medium" data-testid={`text-label-${resource.id}`}>
                    {resource.label}
                  </p>
                  <p className="text-sm text-muted-foreground" data-testid={`text-description-${resource.id}`}>
                    {resource.description}
                  </p>
                </div>
              </TableCell>
              
              <TableCell>
                <a 
                  href={resource.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline flex items-center"
                  data-testid={`link-url-${resource.id}`}
                >
                  {new URL(resource.url).hostname}
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </TableCell>
              
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {resource.tags?.map((tag) => (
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
              </TableCell>
              
              <TableCell>
                <div className="flex items-center space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(resource)}
                    data-testid={`button-edit-resource-${resource.id}`}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(resource.id)}
                    data-testid={`button-delete-resource-${resource.id}`}
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
