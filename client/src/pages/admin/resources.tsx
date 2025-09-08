import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { ResourceTable } from "@/components/admin/ResourceTable";
import { ResourceForm } from "@/components/admin/ResourceForm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Plus, Loader2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { Resource, InsertResource, UpdateResource } from "@shared/schema";

export default function AdminResources() {
  const [showForm, setShowForm] = useState(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['/api/admin/resources'],
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertResource) => {
      const response = await apiRequest('POST', '/api/admin/resources', data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/resources'] });
      queryClient.invalidateQueries({ queryKey: ['/api/resources'] });
      setShowForm(false);
      toast({
        title: "Resource created",
        description: "New resource has been added",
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
    mutationFn: async ({ id, data }: { id: string; data: UpdateResource }) => {
      const response = await apiRequest('PUT', `/api/admin/resources/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/resources'] });
      queryClient.invalidateQueries({ queryKey: ['/api/resources'] });
      setEditingResource(null);
      toast({
        title: "Resource updated",
        description: "Resource changes have been saved",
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
      const response = await apiRequest('DELETE', `/api/admin/resources/${id}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/resources'] });
      queryClient.invalidateQueries({ queryKey: ['/api/resources'] });
      toast({
        title: "Resource deleted",
        description: "Resource has been removed",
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

  const reorderMutation = useMutation({
    mutationFn: async (resourceIds: string[]) => {
      const response = await apiRequest('POST', '/api/admin/resources/reorder', { resourceIds });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/resources'] });
      queryClient.invalidateQueries({ queryKey: ['/api/resources'] });
      toast({
        title: "Order updated",
        description: "Resource order has been saved",
      });
    },
    onError: (error) => {
      toast({
        title: "Reorder failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleCreate = (data: InsertResource) => {
    createMutation.mutate(data);
  };

  const handleUpdate = (id: string, data: UpdateResource) => {
    updateMutation.mutate({ id, data });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this resource?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleEdit = (resource: Resource) => {
    setEditingResource(resource);
  };

  const handleReorder = (resourceIds: string[]) => {
    reorderMutation.mutate(resourceIds);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground font-serif">Resource Management</h1>
            <p className="text-muted-foreground">
              Manage democracy resources and external links
            </p>
          </div>
          <Button 
            onClick={() => setShowForm(true)}
            data-testid="button-new-resource"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Resource
          </Button>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-muted-foreground">Loading resources...</p>
          </div>
        ) : (
          <ResourceTable
            resources={data?.resources || []}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onReorder={handleReorder}
          />
        )}

        {/* Create Resource Dialog */}
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Resource</DialogTitle>
            </DialogHeader>
            <ResourceForm
              onSubmit={handleCreate}
              isLoading={createMutation.isPending}
              onCancel={() => setShowForm(false)}
            />
          </DialogContent>
        </Dialog>

        {/* Edit Resource Dialog */}
        <Dialog open={!!editingResource} onOpenChange={() => setEditingResource(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Resource</DialogTitle>
            </DialogHeader>
            {editingResource && (
              <ResourceForm
                resource={editingResource}
                onSubmit={(data) => handleUpdate(editingResource.id, data)}
                isLoading={updateMutation.isPending}
                onCancel={() => setEditingResource(null)}
                isEdit
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
