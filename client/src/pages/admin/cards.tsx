import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { CardTable } from "@/components/admin/CardTable";
import { CardForm } from "@/components/admin/CardForm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Plus, Loader2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { Card, InsertCard, UpdateCard } from "@shared/schema";

export default function AdminCards() {
  const [showForm, setShowForm] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['/api/admin/cards'],
  });

  const createMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch('/api/admin/cards', {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });
      if (!response.ok) {
        const error = await response.text();
        throw new Error(error || 'Failed to create card');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/cards'] });
      setShowForm(false);
      toast({
        title: "Card created",
        description: "New democracy card has been added",
      });
    },
    onError: (error) => {
      toast({
        title: "Creation failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateCard }) => {
      const response = await apiRequest('PUT', `/api/admin/cards/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/cards'] });
      setEditingCard(null);
      toast({
        title: "Card updated",
        description: "Card changes have been saved",
      });
    },
    onError: (error) => {
      toast({
        title: "Update failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest('DELETE', `/api/admin/cards/${id}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/cards'] });
      toast({
        title: "Card deleted",
        description: "Card has been removed",
      });
    },
    onError: (error) => {
      toast({
        title: "Delete failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleCreate = (formData: FormData) => {
    createMutation.mutate(formData);
  };

  const handleUpdate = (id: string, data: UpdateCard) => {
    updateMutation.mutate({ id, data });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this card?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleEdit = (card: Card) => {
    setEditingCard(card);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground font-serif">Card Management</h1>
            <p className="text-muted-foreground">
              Upload and manage democracy action cards
            </p>
          </div>
          <Button 
            onClick={() => setShowForm(true)}
            data-testid="button-new-card"
          >
            <Plus className="w-4 h-4 mr-2" />
            Upload New Card
          </Button>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-muted-foreground">Loading cards...</p>
          </div>
        ) : (
          <CardTable
            cards={data?.cards || []}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

        {/* Create Card Dialog */}
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Upload New Card</DialogTitle>
            </DialogHeader>
            <CardForm
              onSubmit={handleCreate}
              isLoading={createMutation.isPending}
              onCancel={() => setShowForm(false)}
            />
          </DialogContent>
        </Dialog>

        {/* Edit Card Dialog */}
        <Dialog open={!!editingCard} onOpenChange={() => setEditingCard(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Card</DialogTitle>
            </DialogHeader>
            {editingCard && (
              <CardForm
                card={editingCard}
                onSubmit={(data) => {
                  if (data instanceof FormData) {
                    // Convert FormData to UpdateCard object for updates
                    const updateData: UpdateCard = {};
                    for (const [key, value] of Array.from(data.entries())) {
                      if (key !== 'file' && typeof value === 'string') {
                        (updateData as any)[key] = value;
                      }
                    }
                    handleUpdate(editingCard.id, updateData);
                  }
                }}
                isLoading={updateMutation.isPending}
                onCancel={() => setEditingCard(null)}
                isEdit
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
