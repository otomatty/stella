import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { TASK_KIND_LABELS } from "@stella/shared/tasks/manifest";
import type { StaffTaskDetail as Detail } from "@stella/shared/tasks/staff-stage";
import { PageContainer } from "@/components/common/PageContainer";
import { PageHeader } from "@/components/common/PageHeader";
import { useAppShell } from "@/components/shell/app-shell-context";
import { TaskBoardPanel } from "@/components/instructor/TaskBoardPanel";
import { LessonMarkdown } from "@/components/learner/MarkdownSlides";
import { ProblemStatement } from "@/components/learner/ProblemStatement";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fetchStaffTaskDetail } from "@/lib/staff-stage-api";
import { StaffEnrollButton } from "./StaffEnrollButton";
import {
  parseStaffTaskTab,
  staffTaskCounts,
  staffTaskStatement,
  taskGithubUrl,
  type StaffTaskTab,
} from "./staff-task-detail";

const tabs: { value: StaffTaskTab; label: string }[] = [
  { value: "overview", label: "概要" },
  { value: "statement", label: "課題文" },
  { value: "submissions", label: "提出の状況" },
  { value: "revisions", label: "バージョン履歴" },
];

export function StaffTaskDetail({ stageId, taskId }: { stageId: string; taskId: string }) {
  const shell = useAppShell();
  const { tab } = useSearch({ from: "/_app/stages/$stageId/tasks/$" });
  const navigate = useNavigate({ from: "/stages/$stageId/tasks/$" });
  const [data, setData] = useState<Detail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const pending = useRef<AbortController | null>(null);
  const load = useCallback(async () => {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    const { signal } = controller;
    setLoading(true);
    setData(null);
    setError(null);
    try {
      const detail = await fetchStaffTaskDetail(taskId, signal);
      if (signal.aborted) return;
      if (detail.stage.id !== stageId) throw new Error("このステージの課題ではありません");
      setData(detail);
    } catch (err) {
      if (!signal.aborted) setError(err instanceof Error ? err.message : "取得に失敗しました");
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, [stageId, taskId]);
  useEffect(() => {
    void load();
    return () => pending.current?.abort();
  }, [load]);
  const changeTab = (value: string) => void navigate({ search: { tab: parseStaffTaskTab(value) } });
  const statement = staffTaskStatement(data ?? { readme: null });
  const back = (
    <nav
      aria-label="パンくず"
      className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-ink-2"
    >
      <div className="flex flex-wrap gap-2">
        <Link to="/stages" className="hover:underline">
          ステージ管理
        </Link>
        {data ? (
          <>
            <span aria-hidden="true">›</span>
            <Link
              to="/stages/$stageId"
              params={{ stageId }}
              search={{ tab: "tasks" }}
              className="hover:underline"
            >
              {data.stage.title}
            </Link>
            <span aria-hidden="true">›</span>
            <span>{data.section.title}</span>
          </>
        ) : null}
      </div>
      {data ? (
        <div className="flex flex-wrap gap-4">
          {data.neighbors.previous ? (
            <TaskLink stageId={stageId} taskId={data.neighbors.previous.id}>
              ← 前の課題: {data.neighbors.previous.title}
            </TaskLink>
          ) : null}
          {data.neighbors.next ? (
            <TaskLink stageId={stageId} taskId={data.neighbors.next.id}>
              次の課題: {data.neighbors.next.title} →
            </TaskLink>
          ) : null}
        </div>
      ) : null}
    </nav>
  );
  return (
    <PageContainer size="wide" className="space-y-5">
      {!loading && (error || !data) ? back : null}
      {loading ? (
        <StaffTaskDetailSkeleton back={back} tab={tab} />
      ) : error ? (
        <div className="space-y-3">
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
          <Button onClick={() => void load()}>再読み込み</Button>
        </div>
      ) : data ? (
        <>
          <PageHeader
            className="mb-0"
            back={back}
            eyebrow={
              <>
                <Badge>{TASK_KIND_LABELS[data.task.kind]}</Badge>
                <Badge>{data.task.manifest.runner}</Badge>
                <Badge>{environmentLabel(data.task.manifest.environment)}</Badge>
                <Badge>目安 {data.task.estimatedMinutes} 分</Badge>
              </>
            }
            title={data.task.title}
            sub={<p className="break-all font-mono text-xs text-ink-3">{data.task.id}</p>}
            actions={
              <>
                <StaffEnrollButton stageId={stageId} onOpenAsLearner={shell.openStageAsLearner} />
                <Button asChild variant="outline">
                  <a
                    href={taskGithubUrl(data.sourcePath)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub で開く
                  </a>
                </Button>
              </>
            }
          />
          <Tabs value={tab} onValueChange={changeTab}>
            <TabsList aria-label="課題詳細">
              {tabs.map(({ value, label }) => (
                <TabsTrigger key={value} value={value}>
                  {value === "statement" ? statement.label : label}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value="overview">
              <Overview
                data={data}
                statement={statement}
                onStatement={() => changeTab("statement")}
              />
            </TabsContent>
            <TabsContent value="statement">
              <Card className="space-y-4 p-4 md:p-6">
                <p className="text-xs text-ink-3">
                  {data.task.manifest.problems.some((problem) => problem.statement)
                    ? "受講者はWebの問題文とVS Codeの課題パネルで同じ内容を読めます。"
                    : statement.note}
                </p>
                {data.problems ? (
                  <ul className="space-y-4">
                    {data.problems.map((problem) => {
                      const authored = data.task.manifest.problems.find(
                        (item) => item.id === problem.id,
                      );
                      return (
                        <li
                          key={problem.id}
                          className="space-y-2 border-b border-border pb-4 last:border-b-0 last:pb-0"
                        >
                          <h3 className="font-medium">
                            {problem.label} {problem.title}
                          </h3>
                          <code className="break-all text-xs text-ink-3">{problem.source}</code>
                          {authored?.statement ? (
                            <div className="prose-lms">
                              <ProblemStatement
                                taskId={data.task.id}
                                problemId={problem.id}
                                figures={authored.figures}
                              >
                                {authored.statement}
                              </ProblemStatement>
                            </div>
                          ) : (
                            problem.statement !== null && (
                              <pre className="whitespace-pre-wrap break-words font-mono text-sm">
                                {problem.statement}
                              </pre>
                            )
                          )}
                        </li>
                      );
                    })}
                  </ul>
                ) : data.readme === null ? (
                  <p className="text-sm text-ink-3">課題文がありません</p>
                ) : (
                  <LessonMarkdown>{data.readme}</LessonMarkdown>
                )}
              </Card>
            </TabsContent>
            <TabsContent value="submissions">
              <div className="space-y-4">
                <TaskBoardPanel
                  embedded
                  taskId={taskId}
                  onOpen={(submissionId) =>
                    void navigate({ to: "/reviews/$submissionId", params: { submissionId } })
                  }
                />
              </div>
            </TabsContent>
            <TabsContent value="revisions">
              <Card className="space-y-4 p-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ハッシュ</TableHead>
                      <TableHead>日時</TableHead>
                      <TableHead>バージョン</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.revisions.map((revision) => (
                      <TableRow key={revision.contentHash}>
                        <TableCell className="font-mono" title={revision.contentHash}>
                          {revision.contentHash.slice(0, 8)}
                        </TableCell>
                        <TableCell>{dateLabel(revision.createdAt)}</TableCell>
                        <TableCell>
                          {revision.contentHash === data.task.contentHash ? (
                            <Badge variant="success">いまのバージョン</Badge>
                          ) : null}
                        </TableCell>
                      </TableRow>
                    ))}
                    {data.revisions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={3}>バージョン履歴はありません</TableCell>
                      </TableRow>
                    ) : null}
                  </TableBody>
                </Table>
                <ExternalLink href={taskGithubUrl(data.sourcePath, "history")}>
                  GitHub で変更の履歴を見る
                </ExternalLink>
              </Card>
            </TabsContent>
          </Tabs>
        </>
      ) : null}
    </PageContainer>
  );
}

function TaskLink({
  stageId,
  taskId,
  children,
}: {
  stageId: string;
  taskId: string;
  children: ReactNode;
}) {
  return (
    <Link
      to="/stages/$stageId/tasks/$"
      params={{ stageId, _splat: taskId }}
      search={{ tab: "overview" }}
      className="break-words text-brand hover:underline"
    >
      {children}
    </Link>
  );
}
function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
      {children}
    </a>
  );
}
function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="min-w-0 space-y-3 p-4 text-[13px]">
      <h2 className="font-semibold">{title}</h2>
      {children}
    </Card>
  );
}
function dateLabel(value: string) {
  return new Date(value).toLocaleString("ja-JP");
}
function environmentLabel(environment: Detail["task"]["manifest"]["environment"]) {
  if (!environment) return "環境の指定なし";
  return (
    environment.id ??
    Object.entries(environment)
      .map(([tool, requirement]) => `${tool}: ${JSON.stringify(requirement)}`)
      .join(" · ")
  );
}

function Overview({
  data,
  statement,
  onStatement,
}: {
  data: Detail;
  statement: ReturnType<typeof staffTaskStatement>;
  onStatement: () => void;
}) {
  const { task } = data;
  const { manifest } = task;
  return (
    <div className="space-y-4">
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <div className="min-w-0 space-y-4">
          <Panel title="求めること">
            {statement.summary ? <p>{statement.summary}</p> : null}
            <Button variant="outline" size="sm" onClick={onStatement}>
              {statement.action}
            </Button>
          </Panel>
          <Panel title="判定の項目">
            {manifest.problems?.length ? (
              <>
                <p>
                  全 {manifest.problems.length} 問のテストが通ると合格します。AI
                  のレビューには回しません。
                </p>
                <ol className="list-decimal space-y-3 pl-5">
                  {manifest.problems.map((problem) => (
                    <li key={problem.id}>
                      {problem.title} <code className="break-all">{problem.id}</code>
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <>
                <h3 className="font-medium">ルーブリック</h3>
                {data.rubric.length ? (
                  <ul className="space-y-3">
                    {data.rubric.map((item) => (
                      <li key={item.id} className="space-y-1">
                        <code className="break-all">{item.id}</code>{" "}
                        {item.required ? <Badge>必須</Badge> : null}
                        <p>{item.criterion}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-ink-3">ルーブリックの指定なし</p>
                )}
                <h3 className="font-medium">コーディング規則</h3>
                {data.codingRules.length ? (
                  <ul className="space-y-3">
                    {data.codingRules.map((rule) => (
                      <li key={rule.id} className="space-y-1">
                        <code className="break-all">{rule.id}</code>{" "}
                        {rule.required ? <Badge>必須</Badge> : null}
                        <p className="font-medium">{rule.title}</p>
                        <p>{rule.statement}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-ink-3">コーディング規則の指定なし</p>
                )}
              </>
            )}
          </Panel>
          <Panel title="提出と手元の確認">
            <dl className="space-y-3">
              <div>
                <dt className="text-ink-3">提出するファイル</dt>
                <dd className="break-all font-mono">
                  {manifest.submit.files.join("、") || "なし"}
                </dd>
              </div>
              <div>
                <dt className="text-ink-3">説明</dt>
                <dd>{data.submission.explanation ? "必須" : "不要"}</dd>
              </div>
              <div>
                <dt className="text-ink-3">デバッグの記録</dt>
                <dd>{data.submission.debuggingRecord ? "必須" : "不要"}</dd>
              </div>
              <div>
                <dt className="text-ink-3">変えられないファイル</dt>
                <dd className="break-all font-mono">{manifest.protected.join("、") || "なし"}</dd>
              </div>
              <div>
                <dt className="text-ink-3">runner と環境</dt>
                <dd className="break-words">
                  {manifest.runner} · {environmentLabel(manifest.environment)}
                </dd>
              </div>
              <div>
                <dt className="text-ink-3">lint / 整形の確認</dt>
                <dd>
                  lint: {manifest.checks.lint ? "あり" : "なし"} / 整形:{" "}
                  {manifest.checks.format ? "あり" : "なし"}
                </dd>
              </div>
            </dl>
          </Panel>
        </div>
        <div className="min-w-0 space-y-4">
          <Panel title="受講者の状況">
            <dl className="grid grid-cols-2 gap-3">
              {staffTaskCounts(data.counts).map(({ label, count }) => (
                <div key={label} className="flex justify-between gap-2">
                  <dt>{label}</dt>
                  <dd className="font-semibold tabular-nums">{count}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-ink-3">受講者だけの人数です。管理者は含みません。</p>
          </Panel>
          <Panel title="スキルと出典">
            <dl className="space-y-3">
              <div>
                <dt className="text-ink-3">使うスキル (uses)</dt>
                <dd className="break-words">{task.skills.uses.join("、") || "なし"}</dd>
              </div>
              <div>
                <dt className="text-ink-3">確認するスキル (assesses)</dt>
                <dd className="break-words">{task.skills.assesses.join("、") || "なし"}</dd>
              </div>
              <div>
                <dt className="text-ink-3">pattern</dt>
                <dd className="break-all font-mono">{task.pattern}</dd>
              </div>
            </dl>
            {manifest.references?.length ? (
              <ul className="space-y-3">
                {manifest.references.map((source) => (
                  <li key={source.id}>
                    <ExternalLink href={source.url}>{source.title}</ExternalLink>
                    <p className="text-xs text-ink-3">
                      {source.publisher} · {source.section} · {source.documentVersion}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-ink-3">出典の指定なし</p>
            )}
          </Panel>
          <Panel title="バージョン">
            <p className="font-mono" title={task.contentHash}>
              {task.contentHash.slice(0, 8)}
            </p>
            <p className="text-ink-3">
              最新の記録: {data.revisions[0] ? dateLabel(data.revisions[0].createdAt) : "なし"}
            </p>
          </Panel>
        </div>
      </div>
      {data.reviewNotes !== null ? (
        <Card>
          <details>
            <summary className="cursor-pointer p-4 text-[13px] font-semibold">
              レビューの観点 <Badge>受講者には出ない</Badge>
            </summary>
            <div className="border-t border-border p-4">
              <LessonMarkdown>{data.reviewNotes}</LessonMarkdown>
            </div>
          </details>
        </Card>
      ) : null}
    </div>
  );
}

function StaffTaskDetailSkeleton({ back, tab }: { back: ReactNode; tab: StaffTaskTab }) {
  const learnerCounts = staffTaskCounts({
    started: 0,
    localPassed: 0,
    submitted: 0,
    reviewing: 0,
    waiting: 0,
    resubmit: 0,
    passed: 0,
  });
  return (
    <div className="space-y-5">
      <span role="status" aria-busy="true" aria-live="polite" className="sr-only">
        課題詳細を読み込んでいます
      </span>
      <PageHeader
        className="mb-0"
        back={back}
        eyebrow={["w-14", "w-16", "w-24", "w-20"].map((width) => (
          <Skeleton key={width} aria-hidden="true" className={`h-5 rounded-full ${width}`} />
        ))}
        title={
          <span aria-hidden="true" className="flex h-[1.5em] items-center">
            <span className="h-[1em] w-80 max-w-full animate-pulse rounded-md bg-muted" />
          </span>
        }
        sub={
          <div aria-hidden="true" className="flex items-center font-mono text-xs leading-4">
            <Skeleton className="my-0.5 h-3 w-40 max-w-full" />
          </div>
        }
        actions={
          <>
            <Skeleton aria-hidden="true" className="h-7 w-36 rounded-full" />
            <Skeleton aria-hidden="true" className="h-8 w-28 rounded-full border border-border-2" />
          </>
        }
      />
      <Tabs value={tab} aria-hidden="true">
        <TabsList aria-label="課題詳細">
          {tabs.map(({ value, label }) => (
            <TabsTrigger key={value} value={value} disabled className="disabled:opacity-100">
              {value === "statement" ? "問題" : label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tab === "overview" ? (
          <div className="mt-5 grid items-start gap-4 lg:grid-cols-2">
            <Panel title="求めること">
              <div aria-hidden="true" className="flex h-5 items-center">
                <Skeleton className="h-3 w-64 max-w-full" />
              </div>
              <Skeleton
                aria-hidden="true"
                className="h-7 w-32 rounded-full border border-border-2"
              />
            </Panel>
            <Panel title="受講者の状況">
              <dl className="grid grid-cols-2 gap-3">
                {learnerCounts.map(({ label }) => (
                  <div key={label} className="flex justify-between gap-2">
                    <dt>{label}</dt>
                    <dd aria-hidden="true" className="flex h-5 shrink-0 items-center">
                      <Skeleton className="h-3 w-5" />
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs text-ink-3">受講者だけの人数です。管理者は含みません。</p>
            </Panel>
          </div>
        ) : (
          <Card className="mt-5 p-4">
            {["w-4/5", "w-2/3", "w-3/4"].map((width) => (
              <div key={width} className="flex h-5 items-center">
                <Skeleton className={`h-3.5 ${width}`} />
              </div>
            ))}
          </Card>
        )}
      </Tabs>
    </div>
  );
}
