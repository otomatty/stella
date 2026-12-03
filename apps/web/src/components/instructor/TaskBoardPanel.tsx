import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  REVIEW_QUEUE_GROUP_LABELS,
  reviewQueueGroup,
  type TaskBoard,
} from "@stella/shared/review/review-desk";
import { ChevronLeft, Compass, Megaphone } from "@/lib/icons";
import { passByLabel } from "@/lib/review-queue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { createAnnouncement } from "@/lib/notifications-api";
import { fetchTaskBoard, routeToDiscovery } from "@/lib/review-desk-api";

interface TaskBoardPanelBaseProps {
  taskId: string;
  onOpen: (submissionId: string) => void;
  /** 発見教材の画面へ (下書きはそこで作る)。 */
  onOpenDiscovery: () => void;
}

type TaskBoardPanelProps = TaskBoardPanelBaseProps &
  ({ embedded: true; onClose?: () => void } | { embedded?: false; onClose: () => void });

const VERDICT_LABELS = { pass: "合格", resubmit: "再提出", fail: "不合格" } as const;

/**
 * 同じ課題の受講者ごとの最新の提出を並べる。共通のつまずきは受講者全体に補足を送るか、
 * つまずき教材の待ち行列に回す。
 */
export function TaskBoardPanel({
  embedded = false,
  taskId,
  onOpen,
  onClose,
  onOpenDiscovery,
}: TaskBoardPanelProps) {
  const [board, setBoard] = useState<TaskBoard | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setBoard(null);
    setError(null);
    fetchTaskBoard(taskId, controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;
        setBoard(data);
        setTitle((prev) => prev || `「${data.task.title}」の補足`);
      })
      .catch((err) => {
        if (!controller.signal.aborted)
          setError(err instanceof Error ? err.message : "提出を読み込めませんでした");
      });
    return () => controller.abort();
  }, [taskId]);

  const postSupplement = async () => {
    if (!board || !title.trim() || !body.trim()) return;
    setPosting(true);
    try {
      await createAnnouncement({
        stageId: board.task.stageId,
        title: title.trim(),
        body: body.trim(),
      });
      toast.success("ステージの受講者全体に補足を送りました");
      setBody("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "補足を送れませんでした");
    } finally {
      setPosting(false);
    }
  };

  const toDiscovery = async () => {
    try {
      const { topic } = await routeToDiscovery(taskId, null);
      toast.success(`発見教材の待ち行列に回しました: ${topic}`, {
        action: { label: "発見教材を開く", onClick: onOpenDiscovery },
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "発見教材に回せませんでした");
    }
  };

  return (
    <div>
      {!embedded ? (
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-1 mb-3 text-ink-3 text-[12.5px] hover:text-foreground"
        >
          <ChevronLeft size={14} />
          キューに戻る
        </button>
      ) : null}
      {error ? <p className="text-sm text-destructive mb-3">{error}</p> : null}
      {board === null ? (
        error ? null : (
          <p className="text-ink-3 text-[12.5px]">読み込んでいます…</p>
        )
      ) : (
        <>
          {!embedded ? <h2 className="text-lg font-semibold mb-0.5">{board.task.title}</h2> : null}
          <p className="text-[12px] text-ink-3 mb-4">
            {!embedded ? (
              <>
                {board.task.stageTitle} · パターン {board.task.pattern} ·{" "}
              </>
            ) : null}
            受講者 {board.submissions.length}
            名の最新の提出
          </p>
          <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <Card className="overflow-hidden">
              <div className="px-4 py-3">
                <Button size="sm" type="button" onClick={() => void toDiscovery()}>
                  <Compass size={11} />
                  課題全体をつまずき教材へ回す
                </Button>
              </div>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>全体への補足</CardTitle>
              </CardHeader>
              <div className="px-4 pb-4 text-[12.5px]">
                <p className="text-ink-3 mb-2">
                  ステージ「{board.task.stageTitle}
                  」の受講者全員にお知らせとして送ります。特定の受講者の名前や提出には触れないでください。
                </p>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  aria-label="補足の題名"
                  className="mb-2"
                />
                <Textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  aria-label="補足の本文"
                  placeholder="共通のつまずきと、直し方の手がかり"
                  className="min-h-[120px] mb-2"
                />
                <Button
                  type="button"
                  variant="primary"
                  disabled={posting || !title.trim() || !body.trim()}
                  onClick={() => void postSupplement()}
                >
                  <Megaphone size={13} />
                  補足を送る
                </Button>
              </div>
            </Card>
          </div>
          <Card className="overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>受講者</TableHead>
                  <TableHead>状態</TableHead>
                  <TableHead>提出</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {board.submissions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-ink-3 py-6">
                      提出はまだありません
                    </TableCell>
                  </TableRow>
                ) : (
                  board.submissions.map((s) => (
                    <TableRow
                      key={s.submissionId}
                      interactive
                      onClick={() => onOpen(s.submissionId)}
                    >
                      <TableCell className="font-medium">{s.studentName}</TableCell>
                      <TableCell>
                        {s.verdict ? (
                          <Badge variant={s.verdict === "pass" ? "success" : "warning"}>
                            {passByLabel(s) ?? VERDICT_LABELS[s.verdict]}
                          </Badge>
                        ) : (
                          <Badge variant="warning">
                            {
                              REVIEW_QUEUE_GROUP_LABELS[
                                reviewQueueGroup({ taskId, routeReasons: s.routeReasons })
                              ]
                            }
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-ink-3">
                        {s.attempt}回目 · {new Date(s.submittedAt).toLocaleDateString("ja-JP")}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </Card>
        </>
      )}
    </div>
  );
}
