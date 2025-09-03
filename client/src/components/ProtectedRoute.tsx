import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useLocation } from "wouter";
import { useEffect } from "react";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [, setLocation] = useLocation();
  
  const { data: authStatus, isLoading } = useQuery({
    queryKey: ['/api/admin/auth-status'],
  });

  useEffect(() => {
    if (!isLoading && authStatus && !authStatus.authenticated) {
      setLocation('/admin/login');
    }
  }, [authStatus, isLoading, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (!authStatus?.authenticated) {
    return null; // Will redirect
  }

  if (authStatus.pending2FA) {
    setLocation('/admin/verify-2fa');
    return null;
  }

  return <>{children}</>;
}
