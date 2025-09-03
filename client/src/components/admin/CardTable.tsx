import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit, Trash2, Eye } from "lucide-react";
import { formatDisplayDate } from "@/lib/time";
import type { Card } from "@shared/schema";

interface CardTableProps {
  cards: Card[];
  onEdit: (card: Card) => void;
  onDelete: (id: string) => void;
}

export function CardTable({ cards, onEdit, onDelete }: CardTableProps) {
  if (cards.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Eye className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No cards uploaded
        </h3>
        <p className="text-muted-foreground text-sm">
          Upload your first democracy card to get started
        </p>
      </div>
    );
  }

  const getStatusColor = (status: Card['status']) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'draft': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'archived': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Preview</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Go Live Date</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="w-[100px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {cards.map((card) => (
            <TableRow key={card.id} data-testid={`row-card-${card.id}`}>
              <TableCell>
                <div className="w-16 h-10 rounded overflow-hidden bg-muted">
                  <img 
                    src={`/cards/${card.filename}`} 
                    alt={card.alt}
                    className="w-full h-full object-cover"
                    data-testid={`img-preview-${card.id}`}
                  />
                </div>
              </TableCell>
              
              <TableCell>
                <div>
                  <p className="font-medium" data-testid={`text-title-${card.id}`}>
                    {card.title || card.filename}
                  </p>
                  <p className="text-sm text-muted-foreground truncate max-w-[200px]" data-testid={`text-alt-${card.id}`}>
                    {card.alt}
                  </p>
                </div>
              </TableCell>
              
              <TableCell>
                <Badge 
                  className={getStatusColor(card.status)}
                  data-testid={`badge-status-${card.id}`}
                >
                  {card.status}
                </Badge>
              </TableCell>
              
              <TableCell>
                <span className="text-sm text-muted-foreground" data-testid={`text-golive-${card.id}`}>
                  {card.goLive ? formatDisplayDate(card.goLive) : '—'}
                </span>
              </TableCell>
              
              <TableCell>
                <span className="text-sm text-muted-foreground" data-testid={`text-created-${card.id}`}>
                  {formatDisplayDate(card.createdAt.split('T')[0])}
                </span>
              </TableCell>
              
              <TableCell>
                <div className="flex items-center space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(card)}
                    data-testid={`button-edit-${card.id}`}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(card.id)}
                    data-testid={`button-delete-${card.id}`}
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
