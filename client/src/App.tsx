import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { useAuth } from "@/hooks/use-auth";
import { useEffect } from "react";

import Home from "@/pages/home";
import Space from "@/pages/space";
import WhatWeDo from "@/pages/what-we-do";
import Work from "@/pages/work";
import Visit from "@/pages/visit";
import Events from "@/pages/services/events";
import ContentProduction from "@/pages/services/content-production";
import Culinary from "@/pages/services/culinary";
import NotFound from "@/pages/not-found";

import AdminLogin from "@/pages/admin/login";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminLeads from "@/pages/admin/leads";
import AdminCampaigns from "@/pages/admin/campaigns";
import AdminContent from "@/pages/admin/content";
import AdminAnalytics from "@/pages/admin/analytics";
import AdminUsers from "@/pages/admin/users";

function AdminProtectedRoute({ component: Component }: { component: () => JSX.Element }) {
  const { isAuthenticated, isLoading, adminRole } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || !adminRole)) {
      setLocation("/admin/login");
    }
  }, [isAuthenticated, isLoading, adminRole, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-6 h-6 border border-foreground/20 border-t-foreground/60 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-muted-foreground font-light">Loading</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !adminRole) {
    return null;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/space" component={Space} />
      <Route path="/what-we-do" component={WhatWeDo} />
      <Route path="/events" component={Events} />
      <Route path="/content-production" component={ContentProduction} />
      <Route path="/culinary" component={Culinary} />
      <Route path="/work" component={Work} />
      <Route path="/visit" component={Visit} />

      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin">
        {() => <AdminProtectedRoute component={AdminDashboard} />}
      </Route>
      <Route path="/admin/leads">
        {() => <AdminProtectedRoute component={AdminLeads} />}
      </Route>
      <Route path="/admin/campaigns">
        {() => <AdminProtectedRoute component={AdminCampaigns} />}
      </Route>
      <Route path="/admin/content">
        {() => <AdminProtectedRoute component={AdminContent} />}
      </Route>
      <Route path="/admin/analytics">
        {() => <AdminProtectedRoute component={AdminAnalytics} />}
      </Route>
      <Route path="/admin/users">
        {() => <AdminProtectedRoute component={AdminUsers} />}
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
