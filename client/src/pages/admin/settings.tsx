import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Settings, Download, Loader2, QrCode } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { adminSettingsSchema, type AdminSettingsUpdate } from "@shared/schema";

export default function AdminSettings() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: settings, isLoading } = useQuery({
    queryKey: ['/api/admin/settings'],
  });

  const form = useForm<AdminSettingsUpdate>({
    resolver: zodResolver(adminSettingsSchema),
    defaultValues: {
      enablePush: false,
      cloudflareToken: "",
      captionTemplate: "",
    },
  });

  // Update form when settings load
  if (settings?.settings && !form.formState.isDirty) {
    form.reset({
      enablePush: settings.settings.enablePush,
      cloudflareToken: settings.settings.analytics?.cloudflareToken || "",
      captionTemplate: settings.settings.captionTemplate,
    });
  }

  const updateMutation = useMutation({
    mutationFn: async (data: AdminSettingsUpdate) => {
      const response = await apiRequest('PUT', '/api/admin/settings', data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/settings'] });
      toast({
        title: "Settings saved",
        description: "Your changes have been applied",
      });
    },
    onError: (error) => {
      toast({
        title: "Save failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const exportMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('GET', '/api/admin/export');
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Backup exported",
        description: `Files saved: ${data.files.join(', ')}`,
      });
    },
    onError: (error) => {
      toast({
        title: "Export failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const setupTOTPMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/admin/setup-totp');
      return response.json();
    },
    onSuccess: (data) => {
      // Show QR code in a new window or modal
      const qrWindow = window.open('', '_blank', 'width=400,height=400');
      if (qrWindow) {
        qrWindow.document.write(`
          <html>
            <head><title>TOTP Setup</title></head>
            <body style="text-align: center; padding: 20px; font-family: sans-serif;">
              <h2>Scan QR Code</h2>
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(data.qrUrl)}" alt="TOTP QR Code" />
              <p>Secret: ${data.secret}</p>
              <p>Scan with your authenticator app</p>
            </body>
          </html>
        `);
      }
      toast({
        title: "TOTP configured",
        description: "Two-factor authentication is now enabled",
      });
    },
    onError: (error) => {
      toast({
        title: "TOTP setup failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: AdminSettingsUpdate) => {
    updateMutation.mutate(data);
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Loading settings...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground font-serif">Settings</h1>
          <p className="text-muted-foreground">
            Configure app settings and export backups
          </p>
        </div>

        <div className="grid gap-6">
          {/* App Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>App Configuration</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="enablePush"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">Push Notifications</FormLabel>
                          <FormDescription>
                            Enable daily reminder notifications (requires VAPID keys)
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            data-testid="switch-enable-push"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="cloudflareToken"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Cloudflare Analytics Token</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter Cloudflare Web Analytics token"
                            data-testid="input-cloudflare-token"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Optional: Enable privacy-friendly analytics
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="captionTemplate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Share Caption Template</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Today's #DemocracyWins action: {title}..."
                            rows={3}
                            data-testid="textarea-caption-template"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Use {`{title}`} and {`{permalink}`} as placeholders
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit"
                    disabled={updateMutation.isPending}
                    data-testid="button-save-settings"
                  >
                    {updateMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      "Save Settings"
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={() => setupTOTPMutation.mutate()}
                disabled={setupTOTPMutation.isPending}
                variant="outline"
                data-testid="button-setup-totp"
              >
                <QrCode className="w-4 h-4 mr-2" />
                {setupTOTPMutation.isPending ? "Setting up..." : "Setup TOTP 2FA"}
              </Button>
              <p className="text-sm text-muted-foreground">
                Configure TOTP-based two-factor authentication as backup
              </p>
            </CardContent>
          </Card>

          {/* Backup & Export */}
          <Card>
            <CardHeader>
              <CardTitle>Backup & Export</CardTitle>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() => exportMutation.mutate()}
                disabled={exportMutation.isPending}
                variant="outline"
                data-testid="button-export-backup"
              >
                <Download className="w-4 h-4 mr-2" />
                {exportMutation.isPending ? "Exporting..." : "Export JSON Backup"}
              </Button>
              <p className="text-sm text-muted-foreground mt-2">
                Export all cards and resources to JSON files in /backups/
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
