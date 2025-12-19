import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Lock } from "lucide-react";

export default function AdminLogin() {
  const { user, isLoading, isAuthenticated, adminRole } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isAuthenticated && adminRole) {
      setLocation("/admin");
    }
  }, [isAuthenticated, adminRole, setLocation]);

  const handleLogin = () => {
    window.location.href = "/api/login?returnTo=/admin";
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isAuthenticated && !adminRole) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
              <Lock className="w-6 h-6 text-destructive" />
            </div>
            <CardTitle className="text-xl font-light">Access Denied</CardTitle>
            <CardDescription className="text-muted-foreground font-light">
              Your account does not have admin access. Please contact the site administrator to request access.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm text-muted-foreground text-center space-y-1">
              <p>Signed in as: {user?.email}</p>
              <p className="text-xs font-mono text-muted-foreground/60">
                Your ID: {user?.id}
              </p>
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => window.location.href = "/api/logout"}
              data-testid="button-logout"
            >
              Sign out
            </Button>
            <Button
              variant="ghost"
              className="w-full"
              onClick={() => setLocation("/")}
              data-testid="button-return-home"
            >
              Return to website
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="space-y-2">
            <h1 className="text-2xl font-light tracking-wide">The LiteBox</h1>
            <p className="text-sm text-muted-foreground font-light tracking-widest uppercase">
              Admin
            </p>
          </div>
          <CardTitle className="text-xl font-light">Sign in</CardTitle>
          <CardDescription className="text-muted-foreground font-light">
            Sign in with your Replit account to access the admin dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Button
            className="w-full"
            size="lg"
            onClick={handleLogin}
            data-testid="button-login"
          >
            Sign in with Replit
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            Only authorized team members can access the admin area.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
