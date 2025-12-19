import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminLayout } from "@/components/layout/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Loader2, Trash2, Shield, Users } from "lucide-react";

type AdminRole = "admin" | "manager" | "staff";

interface AdminUser {
  id: string;
  userId: string;
  role: AdminRole;
  createdAt: string | null;
  user?: {
    id: string;
    email: string | null;
    firstName: string | null;
    lastName: string | null;
    profileImageUrl: string | null;
  };
}

const roleLabels: Record<AdminRole, string> = {
  admin: "Admin",
  manager: "Manager",
  staff: "Staff",
};

const roleDescriptions: Record<AdminRole, string> = {
  admin: "Full access to all features including user management",
  manager: "Can manage leads, content, and view analytics",
  staff: "Can view and update leads",
};

export default function AdminUsers() {
  const { toast } = useToast();
  const { user: currentUser } = useAuth();
  const queryClientInstance = useQueryClient();

  const { data: admins, isLoading } = useQuery<AdminUser[]>({
    queryKey: ["/api/admin/users"],
  });

  const updateRoleMutation = useMutation({
    mutationFn: async ({ userId, role }: { userId: string; role: AdminRole }) => {
      return apiRequest("PATCH", `/api/admin/users/${userId}`, { role });
    },
    onSuccess: () => {
      queryClientInstance.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({ title: "Role updated successfully" });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to update role",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: async (userId: string) => {
      return apiRequest("DELETE", `/api/admin/users/${userId}`);
    },
    onSuccess: () => {
      queryClientInstance.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({ title: "User removed from admin access" });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to remove user",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleRoleChange = (userId: string, role: AdminRole) => {
    updateRoleMutation.mutate({ userId, role });
  };

  const handleRemoveUser = (userId: string) => {
    deleteUserMutation.mutate(userId);
  };

  const getInitials = (admin: AdminUser) => {
    if (admin.user?.firstName && admin.user?.lastName) {
      return `${admin.user.firstName[0]}${admin.user.lastName[0]}`.toUpperCase();
    }
    if (admin.user?.email) {
      return admin.user.email[0].toUpperCase();
    }
    return "?";
  };

  const getDisplayName = (admin: AdminUser) => {
    if (admin.user?.firstName && admin.user?.lastName) {
      return `${admin.user.firstName} ${admin.user.lastName}`;
    }
    return admin.user?.email ?? admin.userId;
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="space-y-1">
            <h1 className="text-2xl font-light tracking-wide" data-testid="text-page-heading">
              Team Access
            </h1>
            <p className="text-sm text-muted-foreground font-light">
              Manage who has access to the admin dashboard
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {Object.entries(roleDescriptions).map(([role, description]) => (
            <Card key={role}>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  {roleLabels[role as AdminRole]}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <Users className="w-5 h-5" />
              Admin Users
            </CardTitle>
            <CardDescription>
              Users with access to the admin dashboard. To add a new user, they must first sign in
              with their Replit account, then you can add their Replit ID here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
              </div>
            ) : admins && admins.length > 0 ? (
              <div className="space-y-4">
                {admins.map((admin) => (
                  <div
                    key={admin.id}
                    className="flex items-center justify-between gap-4 p-4 rounded-md border"
                    data-testid={`admin-user-${admin.userId}`}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={admin.user?.profileImageUrl ?? undefined} />
                        <AvatarFallback>{getInitials(admin)}</AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <p className="text-sm font-medium">{getDisplayName(admin)}</p>
                        <p className="text-xs text-muted-foreground">
                          {admin.user?.email ?? `ID: ${admin.userId}`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {admin.userId === currentUser?.id ? (
                        <Badge variant="secondary">You</Badge>
                      ) : (
                        <>
                          <Select
                            value={admin.role}
                            onValueChange={(value) =>
                              handleRoleChange(admin.userId, value as AdminRole)
                            }
                            disabled={updateRoleMutation.isPending}
                          >
                            <SelectTrigger
                              className="w-32"
                              data-testid={`select-role-${admin.userId}`}
                            >
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="admin">Admin</SelectItem>
                              <SelectItem value="manager">Manager</SelectItem>
                              <SelectItem value="staff">Staff</SelectItem>
                            </SelectContent>
                          </Select>

                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                data-testid={`button-remove-${admin.userId}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Remove admin access?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will remove {getDisplayName(admin)}'s access to the admin
                                  dashboard. They can be added back later.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleRemoveUser(admin.userId)}
                                  data-testid="button-confirm-remove"
                                >
                                  Remove
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No admin users configured</p>
                <p className="text-sm mt-2">
                  Set MASTER_ADMIN_REPLIT_ID environment variable to bootstrap the first admin
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Adding New Admin Users</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              To add a new team member as an admin:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
              <li>Have them visit this site and sign in with their Replit account</li>
              <li>Get their Replit user ID (they'll see it on the "Access Denied" page)</li>
              <li>Use the API or database to add them to the admin_users table</li>
            </ol>
            <p className="text-xs text-muted-foreground mt-4">
              Future feature: Add a form here to invite new admin users by email.
            </p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
