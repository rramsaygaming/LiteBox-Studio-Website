import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, AlertCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function AdminLogin() {
  const { user, isLoading, isAuthenticated, login, isLoggingIn, loginError, setup, isSettingUp, setupError, checkSetupRequired } = useAuth();
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const { data: setupData, isLoading: isCheckingSetup } = useQuery({
    queryKey: ["/api/admin/auth/setup-required"],
    queryFn: checkSetupRequired,
  });

  const isSetupMode = setupData?.setupRequired === true;

  useEffect(() => {
    if (isAuthenticated) {
      setLocation("/admin");
    }
  }, [isAuthenticated, setLocation]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      if (isSetupMode) {
        if (!name.trim()) {
          setError("Name is required");
          return;
        }
        await setup({ email, password, name });
      } else {
        await login({ email, password });
      }
      setLocation("/admin");
    } catch (err: any) {
      const errorMessage = err?.message || "An error occurred";
      try {
        const parsed = JSON.parse(errorMessage.split(": ").slice(1).join(": "));
        setError(parsed.message || "An error occurred");
      } catch {
        setError(errorMessage);
      }
    }
  };

  if (isLoading || isCheckingSetup) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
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
          <CardTitle className="text-xl font-light">
            {isSetupMode ? "Create Admin Account" : "Sign in"}
          </CardTitle>
          <CardDescription className="text-muted-foreground font-light">
            {isSetupMode
              ? "Set up your first admin account to get started."
              : "Sign in to access the admin dashboard."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSetupMode && (
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  data-testid="input-name"
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder={isSetupMode ? "Create a password (8+ characters)" : "Enter your password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={isSetupMode ? 8 : undefined}
                data-testid="input-password"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-sm text-destructive">
                <AlertCircle className="w-4 h-4" />
                <span data-testid="text-error">{error}</span>
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={isLoggingIn || isSettingUp}
              data-testid="button-submit"
            >
              {(isLoggingIn || isSettingUp) && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {isSetupMode ? "Create Account" : "Sign In"}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              {isSetupMode
                ? "This will create the first admin account for your site."
                : "Only authorized team members can access the admin area."}
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
