import { useEffect, useState } from "react";
import { toStudyDate } from "@stella/shared/study/activity";
import { Notice } from "@/components/common/Notice";
import { PageHeader } from "@/components/common/PageHeader";
import { IntegrationGroupFilter } from "@/components/integrations/IntegrationGroupFilter";
import { Button } from "@/components/ui/button";
import { type AdminUserCardData, listUserOverview } from "@/lib/admin-users-api";
import { Plus, Upload } from "@/lib/icons";
import { CsvInviteDialog } from "./users-admin/CsvInviteDialog";
import { InviteDialog } from "./users-admin/InviteDialog";
import { UserCardList } from "./users-admin/UserCard";
import { UsersAdminDemo } from "./users-admin/UsersAdminDemo";

export function UsersAdmin({
  currentUserId,
  backendEnabled,
}: {
  currentUserId: string | null;
  backendEnabled: boolean;
}) {
  return backendEnabled ? (
    <UsersAdminLive currentUserId={currentUserId} />
  ) : (
    <UsersAdminDemo currentUserId={currentUserId} />
  );
}

function UsersAdminLive({ currentUserId }: { currentUserId: string | null }) {
  const [groupId, setGroupId] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [csvOpen, setCsvOpen] = useState(false);
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<
    { groupId: string; revision: number } & ({ users: AdminUserCardData[] } | { error: string })
  >();
  useEffect(() => {
    const controller = new AbortController();
    void listUserOverview(groupId, controller.signal)
      .then((users) => {
        if (!controller.signal.aborted) setResult({ groupId, revision, users });
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted)
          setResult({
            groupId,
            revision,
            error: error instanceof Error ? error.message : "ユーザーの一覧を取得できませんでした",
          });
      });
    return () => controller.abort();
  }, [groupId, revision]);

  const shown = result?.groupId === groupId && result.revision === revision ? result : undefined;
  const reload = () => setRevision((previous) => previous + 1);

  return (
    <>
      <PageHeader
        title="ユーザー"
        actions={
          <>
            <IntegrationGroupFilter value={groupId} onChange={setGroupId} />
            <Button onClick={() => setCsvOpen(true)}>
              <Upload size={14} />
              CSV一括招待
            </Button>
            <Button variant="accent" onClick={() => setInviteOpen(true)}>
              <Plus size={14} />
              ユーザーを招待
            </Button>
          </>
        }
      />
      {shown && "error" in shown && (
        <Notice role="alert" className="mb-4">
          {shown.error}
        </Notice>
      )}
      <UserCardList
        users={shown && "users" in shown ? shown.users : null}
        loading={!shown}
        today={toStudyDate(Date.now())}
        currentUserId={currentUserId}
      />
      <InviteDialog open={inviteOpen} onOpenChange={setInviteOpen} onInvited={reload} />
      <CsvInviteDialog open={csvOpen} onOpenChange={setCsvOpen} onInvited={reload} />
    </>
  );
}
