import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

type AdminRole = "admin" | "manager" | "staff" | null;

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthSession {
  user: AdminUser | null;
}

async function fetchSession(): Promise<AuthSession> {
  const response = await fetch("/api/admin/auth/session", {
    credentials: "include",
  });

  if (!response.ok) {
    return { user: null };
  }

  return response.json();
}

async function loginRequest(credentials: { email: string; password: string }): Promise<AuthSession> {
  const response = await apiRequest("POST", "/api/admin/auth/login", credentials);
  return response.json();
}

async function logoutRequest(): Promise<void> {
  await apiRequest("POST", "/api/admin/auth/logout");
}

async function checkSetupRequired(): Promise<{ setupRequired: boolean }> {
  const response = await fetch("/api/admin/auth/setup-required", {
    credentials: "include",
  });
  return response.json();
}

async function setupRequest(data: { email: string; password: string; name: string }): Promise<AuthSession> {
  const response = await apiRequest("POST", "/api/admin/auth/setup", data);
  return response.json();
}

export function useAuth() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery<AuthSession>({
    queryKey: ["/api/admin/auth/session"],
    queryFn: fetchSession,
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const loginMutation = useMutation({
    mutationFn: loginRequest,
    onSuccess: (data) => {
      queryClient.setQueryData(["/api/admin/auth/session"], data);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: logoutRequest,
    onSuccess: () => {
      queryClient.setQueryData(["/api/admin/auth/session"], { user: null });
    },
  });

  const setupMutation = useMutation({
    mutationFn: setupRequest,
    onSuccess: (data) => {
      queryClient.setQueryData(["/api/admin/auth/session"], data);
    },
  });

  const adminRole = data?.user?.role as AdminRole;

  return {
    user: data?.user ?? null,
    adminRole,
    isLoading,
    isAuthenticated: !!data?.user,
    isAdmin: adminRole === "admin",
    isManager: adminRole === "admin" || adminRole === "manager",
    isStaff: !!adminRole,
    login: loginMutation.mutateAsync,
    loginError: loginMutation.error,
    isLoggingIn: loginMutation.isPending,
    logout: logoutMutation.mutate,
    isLoggingOut: logoutMutation.isPending,
    setup: setupMutation.mutateAsync,
    isSettingUp: setupMutation.isPending,
    setupError: setupMutation.error,
    checkSetupRequired,
  };
}
