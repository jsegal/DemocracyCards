import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Shield, Loader2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { verify2FASchema, type Verify2FARequest } from "@shared/schema";

export default function AdminVerify2FA() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const form = useForm<Verify2FARequest>({
    resolver: zodResolver(verify2FASchema),
    defaultValues: {
      code: "",
    },
  });

  const { data: authStatus } = useQuery({
    queryKey: ['/api/admin/auth-status'],
  });

  const verifyMutation = useMutation({
    mutationFn: async (data: Verify2FARequest) => {
      const response = await apiRequest('POST', '/api/admin/verify-2fa', data);
      return response.json();
    },
    onSuccess: () => {
      setLocation('/admin/cards');
      toast({
        title: "Verification successful",
        description: "Welcome to the admin dashboard",
      });
    },
    onError: (error) => {
      toast({
        title: "Verification failed",
        description: error.message,
        variant: "destructive",
      });
      form.reset();
    },
  });

  const onSubmit = (data: Verify2FARequest) => {
    verifyMutation.mutate(data);
  };

  // Redirect if not pending 2FA
  if (authStatus && !authStatus.pending2FA) {
    setLocation('/admin/cards');
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-6 h-6 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl">Two-Factor Authentication</CardTitle>
          <p className="text-muted-foreground">
            Enter the 6-digit verification code
          </p>
        </CardHeader>
        
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem className="text-center">
                    <FormLabel>Verification Code</FormLabel>
                    <FormControl>
                      <InputOTP 
                        maxLength={6} 
                        value={field.value}
                        onChange={field.onChange}
                        data-testid="input-2fa-code"
                      >
                        <InputOTPGroup>
                          <InputOTPSlot index={0} />
                          <InputOTPSlot index={1} />
                          <InputOTPSlot index={2} />
                          <InputOTPSlot index={3} />
                          <InputOTPSlot index={4} />
                          <InputOTPSlot index={5} />
                        </InputOTPGroup>
                      </InputOTP>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <Button 
                type="submit" 
                className="w-full"
                disabled={verifyMutation.isPending || form.watch('code').length !== 6}
                data-testid="button-verify-2fa"
              >
                {verifyMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Verify Code"
                )}
              </Button>
            </form>
          </Form>
          
          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground">
              Didn't receive a code? Check your SMS or authenticator app.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
