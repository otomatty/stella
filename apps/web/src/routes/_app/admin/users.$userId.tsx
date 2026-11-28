import { createFileRoute } from "@tanstack/react-router";
import { UserAdminDetail } from "@/components/admin/users-admin/UserAdminDetail";
import { useAppShell } from "@/components/shell/app-shell-context";

export const Route = createFileRoute("/_app/admin/users/$userId")({
  component: UserDetailPage,
});

function UserDetailPage() {
  const { userId } = Route.useParams();
  const { backendEnabled, currentUserId } = useAppShell();
  return (
    <UserAdminDetail
      key={userId}
      userId={userId}
      currentUserId={currentUserId}
      backendEnabled={backendEnabled}
    />
  );
}
