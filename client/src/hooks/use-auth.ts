import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { User } from "@shared/models/auth";

type AdminRole = "admin" | "manager" | "staff" | null;

interface AuthSession {
  user: User | null;
  adminRole: AdminRole;
}

async function fetchSession(): Promise<AuthSession> {
  const response = await fetch("/api/auth/session", {
    credentials: "include",
  });

  if (response.status === 401) {
    return { user: null, adminRole: null };
  }

  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  return response.json();
}

async function logout(): Promise<void> {
  window.location.href = "/api/logout";
}

export function useAuth() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery<AuthSession>({
    queryKey: ["/api/auth/session"],
    queryFn: fetchSession,
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.setQueryData(["/api/auth/session"], { user: null, adminRole: null });
    },
  });

  return {
    user: data?.user ?? null,
    adminRole: data?.adminRole ?? null,
    isLoading,
    isAuthenticated: !!data?.user,
    isAdmin: data?.adminRole === "admin",
    isManager: data?.adminRole === "admin" || data?.adminRole === "manager",
    isStaff: !!data?.adminRole,
    logout: logoutMutation.mutate,
    isLoggingOut: logoutMutation.isPending,
  };
}
