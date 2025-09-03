import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Upload, Loader2 } from "lucide-react";
import { insertCardSchema, type Card, type InsertCard } from "@shared/schema";
import { z } from "zod";

const cardFormSchema = insertCardSchema.extend({
  file: z.any().optional(),
}).omit({ id: true });

type CardFormData = z.infer<typeof cardFormSchema>;

interface CardFormProps {
  card?: Card;
  onSubmit: (data: FormData | InsertCard) => void;
  isLoading: boolean;
  onCancel: () => void;
  isEdit?: boolean;
}

export function CardForm({ card, onSubmit, isLoading, onCancel, isEdit = false }: CardFormProps) {
  const form = useForm<CardFormData>({
    resolver: zodResolver(cardFormSchema),
    defaultValues: {
      filename: card?.filename || "",
      title: card?.title || "",
      alt: card?.alt || "",
      status: card?.status || "draft",
      goLive: card?.goLive || "",
    },
  });

  const handleSubmit = (data: CardFormData) => {
    if (isEdit) {
      // For edits, send as JSON (no file upload)
      const { file, ...updateData } = data;
      onSubmit(updateData as InsertCard);
    } else {
      // For creates, send as FormData (with file)
      const formData = new FormData();
      
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
          if (key === 'file' && value instanceof FileList && value.length > 0) {
            formData.append('file', value[0]);
          } else if (key !== 'file') {
            formData.append(key, value.toString());
          }
        }
      });

      onSubmit(formData);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        {!isEdit && (
          <FormField
            control={form.control}
            name="file"
            render={({ field: { onChange, ...field } }) => (
              <FormItem>
                <FormLabel>Card Image</FormLabel>
                <FormControl>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <Input
                      type="file"
                      accept=".png"
                      onChange={(e) => onChange(e.target.files)}
                      className="hidden"
                      id="card-file-upload"
                      data-testid="input-card-file"
                      {...field}
                    />
                    <label htmlFor="card-file-upload" className="cursor-pointer">
                      <span className="text-sm font-medium text-foreground">
                        Click to upload PNG file
                      </span>
                      <p className="text-xs text-muted-foreground mt-1">
                        Max 5MB, PNG format only
                      </p>
                    </label>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title (optional)</FormLabel>
              <FormControl>
                <Input
                  placeholder="Register Three Friends to Vote"
                  data-testid="input-card-title"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Display title for the card (if empty, uses filename)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="alt"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Alt Text *</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe the card content for accessibility"
                  rows={2}
                  data-testid="textarea-card-alt"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Required for accessibility - describe what's in the image
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-card-status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="goLive"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Go Live Date (optional)</FormLabel>
                <FormControl>
                  <Input
                    type="date"
                    data-testid="input-card-golive"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  When card becomes available for rotation
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button 
            type="button" 
            variant="outline" 
            onClick={onCancel}
            data-testid="button-cancel-card"
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            disabled={isLoading}
            data-testid="button-save-card"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {isEdit ? "Updating..." : "Creating..."}
              </>
            ) : (
              isEdit ? "Update Card" : "Create Card"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
