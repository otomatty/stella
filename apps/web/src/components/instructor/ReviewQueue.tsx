import { useId, useMemo, useState } from "react";
import type { Submission } from "@stella/shared/review/types";
import {
  REVIEW_QUEUE_GROUP_LABELS,
  REVIEW_QUEUE_GROUPS,
  REVIEW_QUEUE_SORT_LABELS,
  REVIEW_QUEUE_SORTS,
  type ReviewQueueGroup,
  type ReviewQueueSort,
} from "@stella/shared/review/review-desk";
import { BarChart, ChevronRight, ClipboardList, Edit, ListTree, Sparkles } from "@/lib/icons";
import { PageHeader } from "@/components/common/PageHeader";
import { RecordItem, RecordList } from "@/components/common/RecordList";
import { NativeSelect } from "@/components/ui/native-select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { UserAvatar } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { useRefreshSubmissionsOnOpen, useSubmissions } from "@/hooks/useSubmissions";
import { useIsMobileViewport } from "@/hooks/useIsMobileViewport";
import {
  formatWaiting,
  needsHumanReview,
  queueGroupOf,
  sortQueue,
  testsPassedRows,
} from "@/lib/review-queue";
import { ProblemStyleReviews } from "./ProblemStyleReviews";
import { ReviewMetricsPanel } from "./ReviewMetricsPanel";
import { TaskBoardPanel } from "./TaskBoardPanel";

interface ReviewQueueProps {
  setPage: (p: string) => void;
  onOpenReview: (submissionId: string) => void;
  backendEnabled?: boolean;
}

type GroupFilter = "all" | ReviewQueueGroup;

/**
 * 講師のレビュー画面 (#34、07 §6.4)。講師と管理者が使う。
 *
 * - 人に回した提出: 人に回した理由で分け、待ち時間・理由で並べる。行から開いて 1 回の
 *   操作で確定する。同じ課題の提出を並べて見て、共通のつまずきを全体への補足・発見教材に回す。
 * - テストで合格した提出: 受け取った提出から、テストで確定した行を新しい順に読む。判定は変えない。
 * - 見直しの数字: 従来の AI レビューの集計。
 */
export const ReviewQueue = ({
  setPage,
  onOpenReview,
  backendEnabled = false,
}: ReviewQueueProps) => {
  const isMobile = useIsMobileViewport();
  const { submissions } = useSubmissions();
  // 開いたときに取り直す (ほかの講師の確定・AI の結果を反映する)。
  useRefreshSubmissionsOnOpen(backendEnabled);
  const [tab, setTab] = useState("queue");
  const [group, setGroup] = useState<GroupFilter>("all");
  const sortSelectId = useId();
  const [sort, setSort] = useState<ReviewQueueSort>("wait");
  const [boardTaskId, setBoardTaskId] = useState<string | null>(null);

  const { pending, testsPassed } = useMemo(() => {
    return {
      pending: submissions.filter(needsHumanReview),
      testsPassed: testsPassedRows(submissions),
    };
  }, [submissions]);
  const aiReadyCount = pending.filter(
    (submission) => !submission.taskId && submission.aiReady,
  ).length;
  const counts = useMemo(() => {
    const map = new Map<ReviewQueueGroup, number>();
    for (const s of pending) map.set(queueGroupOf(s), (map.get(queueGroupOf(s)) ?? 0) + 1);
    return map;
  }, [pending]);
  const rows = sortQueue(
    group === "all" ? pending : pending.filter((s) => queueGroupOf(s) === group),
    sort,
  );

  const open = (id: string) => {
    onOpenReview(id);
    setPage("review");
  };

  if (boardTaskId) {
    return (
      <TaskBoardPanel
        taskId={boardTaskId}
        onOpen={open}
        onClose={() => setBoardTaskId(null)}
        onOpenDiscovery={() => setPage("discovery")}
      />
    );
  }

  return (
    <>
      <PageHeader
        title="レビュー"
        sub={`人に回した提出 ${pending.length}件 · うちAI下書き準備済 ${aiReadyCount}件`}
      />
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="queue" icon={<Edit />} count={pending.length}>
            人に回した提出
          </TabsTrigger>
          {backendEnabled ? (
            <>
              <TabsTrigger value="tests-passed" icon={<ClipboardList />}>
                テストで合格した提出
              </TabsTrigger>
              <TabsTrigger value="problem-style" icon={<Sparkles />}>
                書き方のレビュー
              </TabsTrigger>
              <TabsTrigger value="metrics" icon={<BarChart />}>
                見直しの数字
              </TabsTrigger>
            </>
          ) : null}
        </TabsList>

        <TabsContent value="queue">
          <div className="flex flex-wrap items-center gap-1.5 mb-3">
            <fieldset className="flex min-w-0 flex-wrap items-center gap-1.5 border-0 p-0 m-0">
              <legend className="sr-only">人に回した理由</legend>
              <Chip active={group === "all"} onClick={() => setGroup("all")}>
                すべて ({pending.length})
              </Chip>
              {REVIEW_QUEUE_GROUPS.map((g) =>
                counts.get(g) ? (
                  <Chip key={g} active={group === g} onClick={() => setGroup(g)}>
                    {REVIEW_QUEUE_GROUP_LABELS[g]} ({counts.get(g)})
                  </Chip>
                ) : null,
              )}
            </fieldset>
            <label
              htmlFor={sortSelectId}
              className="ml-auto flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[12px] text-ink-3"
            >
              並べ方
              <NativeSelect
                id={sortSelectId}
                value={sort}
                onChange={(e) => setSort(e.target.value as ReviewQueueSort)}
                size="sm"
              >
                {REVIEW_QUEUE_SORTS.map((s) => (
                  <option key={s} value={s}>
                    {REVIEW_QUEUE_SORT_LABELS[s]}
                  </option>
                ))}
              </NativeSelect>
            </label>
          </div>
          <Card className="overflow-hidden">
            {isMobile ? (
              rows.length === 0 ? (
                <p className="py-10 text-center text-[13px] text-ink-3">
                  人のレビューを待っている提出はありません
                </p>
              ) : (
                <RecordList aria-label="人に回した提出">
                  {rows.map((r) => (
                    <RecordItem
                      key={r.id}
                      leading={<QueueAvatar submission={r} />}
                      title={r.studentName}
                      subtitle={<QueueAssignment submission={r} isMobile />}
                      badges={
                        <>
                          <QueueReasonBadge submission={r} />
                          <QueueAiBadges submission={r} />
                        </>
                      }
                      meta={formatWaiting(r.submittedAt)}
                      onClick={() => open(r.id)}
                      actions={
                        r.taskId ? (
                          <Button
                            size="icon-sm"
                            type="button"
                            variant="ghost"
                            aria-label="同じ課題の提出を並べて見る"
                            title="同じ課題の提出を並べて見る"
                            onClick={() => setBoardTaskId(r.taskId ?? null)}
                          >
                            <ListTree size={14} />
                          </Button>
                        ) : null
                      }
                    />
                  ))}
                </RecordList>
              )
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>受講者</TableHead>
                    <TableHead>課題</TableHead>
                    <TableHead>理由</TableHead>
                    <TableHead>AI</TableHead>
                    <TableHead>待ち時間</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-ink-3 py-10">
                        人のレビューを待っている提出はありません
                      </TableCell>
                    </TableRow>
                  ) : (
                    rows.map((r) => (
                      <TableRow key={r.id} interactive onClick={() => open(r.id)}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <QueueAvatar submission={r} />
                            <span className="font-medium">{r.studentName}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <QueueAssignment submission={r} />
                        </TableCell>
                        <TableCell>
                          <QueueReasonBadge submission={r} />
                        </TableCell>
                        <TableCell>
                          <QueueAiBadges submission={r} />
                        </TableCell>
                        <TableCell className="text-ink-3">{formatWaiting(r.submittedAt)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            {r.taskId ? (
                              <Button
                                size="sm"
                                type="button"
                                variant="ghost"
                                title="同じ課題の提出を並べて見る"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setBoardTaskId(r.taskId ?? null);
                                }}
                              >
                                <ListTree size={12} />
                                並べて見る
                              </Button>
                            ) : null}
                            <ChevronRight size={14} className="text-ink-4" />
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            )}
          </Card>
        </TabsContent>

        {backendEnabled ? (
          <>
            <TabsContent value="tests-passed">
              <Card className="overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>受講者</TableHead>
                      <TableHead>課題</TableHead>
                      <TableHead>ステージ</TableHead>
                      <TableHead>提出日</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {testsPassed.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center text-ink-3 py-10">
                          テストで合格した提出はありません
                        </TableCell>
                      </TableRow>
                    ) : (
                      testsPassed.map((r) => (
                        <TableRow key={r.id} interactive onClick={() => open(r.id)}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <QueueAvatar submission={r} />
                              <span className="font-medium">{r.studentName}</span>
                            </div>
                          </TableCell>
                          <TableCell>{r.assignmentTitle}</TableCell>
                          <TableCell className="text-ink-3">{r.stageTitle}</TableCell>
                          <TableCell className="text-ink-3">
                            {new Date(r.submittedAt).toLocaleDateString("ja-JP")}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>
            <TabsContent value="problem-style">
              <ProblemStyleReviews />
            </TabsContent>
            <TabsContent value="metrics">
              <ReviewMetricsPanel />
            </TabsContent>
          </>
        ) : null}
      </Tabs>
    </>
  );
};

function QueueAvatar({ submission }: { submission: Submission }) {
  return (
    <UserAvatar
      size="sm"
      src={submission.studentAvatarUrl}
      fallback={submission.studentInitials}
      tone={submission.avatarTone}
    />
  );
}

function QueueAssignment({
  submission,
  isMobile = false,
}: {
  submission: Submission;
  isMobile?: boolean;
}) {
  const Line = isMobile ? "span" : "div";
  return (
    <>
      <Line className={isMobile ? "block text-ink-2" : undefined}>
        {submission.assignmentTitle}
      </Line>
      <Line className={isMobile ? "block text-[11.5px] text-ink-3" : "text-[11.5px] text-ink-3"}>
        {submission.stageTitle}
      </Line>
    </>
  );
}

function QueueReasonBadge({ submission }: { submission: Submission }) {
  const group = queueGroupOf(submission);
  return <Badge>{REVIEW_QUEUE_GROUP_LABELS[group]}</Badge>;
}

function QueueAiBadges({ submission }: { submission: Submission }) {
  if (submission.reviewSource === "tests") return <Badge>テストで確認</Badge>;
  if (!submission.taskId && submission.aiReady) {
    return (
      <Badge variant="accent">
        <Sparkles size={10} />
        下書き
      </Badge>
    );
  }
  // 旧形式の下書きは講師が Editor を開いた時に生成する。
  return (
    <span className="text-ink-3 text-[11.5px]">{submission.taskId ? "記録なし" : "未生成"}</span>
  );
}
