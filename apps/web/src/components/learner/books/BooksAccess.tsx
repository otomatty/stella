import { Link } from "@tanstack/react-router";
import { Fragment, type ReactNode } from "react";
import { AccessDeniedScreen } from "@/components/common/AccessDeniedScreen";
import { useAppShell } from "@/components/shell/app-shell-context";
import { RoleGuard } from "@/components/shell/RoleGuard";

export function BooksAccess({ children }: { children: ReactNode }) {
  const { bookCapabilities, currentUserId, profileRole } = useAppShell();
  if (profileRole === "admin") return <AccessDeniedScreen allow={["learner"]} />;

  return (
    <RoleGuard allow={["learner"]}>
      {bookCapabilities.loading ? (
        <p role="status" className="text-sm text-ink-3">
          読み込んでいます
        </p>
      ) : bookCapabilities.enabled ? (
        <Fragment key={currentUserId}>{children}</Fragment>
      ) : (
        <p>
          <Link to="/" className="text-brand underline">
            この機能は使えません
          </Link>
        </p>
      )}
    </RoleGuard>
  );
}
