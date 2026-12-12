import { Fragment, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import type { StageWithChildren, StageGradebook } from "@stella/shared/cms/types";
import { TASK_KIND_LABELS, type TaskKind } from "@stella/shared/tasks/manifest";
import type { StaffStageTasksResponse } from "@stella/shared/tasks/staff-stage";
import { FilterBar, FilterField } from "@/components/common/FilterBar";
import { PageContainer } from "@/components/common/PageContainer";
import { PageHeader } from "@/components/common/PageHeader";
import { StageIconBadge } from "@/components/common/StageIcon";
import { useAppShell } from "@/components/shell/app-shell-context";
import { NativeSelect } from "@/components/ui/native-select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton, TableSkeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getStageWithChildren } from "@/lib/cms-api";
import { fetchStageGradebook } from "@/lib/certificates-api";
import { getStaffSkillMap, type StaffSkillMapStageNode } from "@/lib/skill-map-api";
import { fetchStaffStageTasks } from "@/lib/staff-stage-api";
import { VideoStatusBadge } from "./VideoStatusBadge";
import { StaffEnrollButton } from "./StaffEnrollButton";
import { StageGrantEditor } from "./StageGrantEditor";
import { StageOfferEditor } from "./StageOfferEditor";
import { stageAudienceLabel, stageStatusLabel } from "./stage-management";
import {
  lessonVideoStatus,
  summarizeStageVideos,
  filterStaffStageTasks,
  groupStageSections,
  prerequisitesLabel,
  LESSON_TYPE_LABELS,
  parseStaffStageTab,
  type StaffStageTab,
  type StaffTaskFilter,
  type StaffStageSection,
} from "./staff-stage-detail";

interface DetailData extends StaffStageTasksResponse {
  content: StageWithChildren;
  node: StaffSkillMapStageNode;
  nodes: StaffSkillMapStageNode[];
}

export function StaffStageDetail({ stageId }: { stageId: string }) {
  const shell = useAppShell();
  const { tab } = useSearch({ from: "/_app/stages/$stageId/" });
  const navigate = useNavigate({ from: "/stages/$stageId/" });
  const [data, setData] = useState<DetailData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [visited, setVisited] = useState({
    stageId,
    learners: tab === "learners",
  });
  useEffect(() => {
    setVisited((previous) => {
      if (previous.stageId !== stageId) return { stageId, learners: tab === "learners" };
      return tab === "learners" && !previous.learners ? { stageId, learners: true } : previous;
    });
  }, [tab, stageId]);
  const [grantOpen, setGrantOpen] = useState(false);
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
      const [content, map, taskData] = await Promise.all([
        getStageWithChildren(stageId, signal),
        getStaffSkillMap(signal),
        fetchStaffStageTasks(stageId, signal),
      ]);
      if (signal.aborted) return;
      const node = map.stages.find((stage) => stage.id === stageId);
      if (!content || !node) throw new Error("ステージが見つかりません");
      setData({ content, node, nodes: map.stages, ...taskData });
    } catch (err) {
      if (!signal.aborted) setError(err instanceof Error ? err.message : "取得に失敗しました");
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, [stageId]);
  useEffect(() => {
    void load();
    return () => pending.current?.abort();
  }, [load]);

  const [attentionTarget, setAttentionTarget] = useState<string | null>(null);
  const videos = data ? summarizeStageVideos(data.content) : null;
  const sections = data ? groupStageSections(data.content, data.tasks) : [];
  const stage = data?.content.stage;
  const node = data?.node;
  const waiting = data?.tasks.reduce((sum, task) => sum + task.counts.waiting, 0) ?? 0;
  const back = (
    <Link to="/stages" className="text-[13px] text-ink-2 hover:underline">
      ← ステージ管理
    </Link>
  );
  return (
    <PageContainer size="wide" className="space-y-5">
      {!loading && (error || !data || !stage || !node) ? back : null}
      {loading ? (
        <StaffStageDetailSkeleton back={back} tab={tab} />
      ) : error ? (
        <div className="space-y-3">
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
          <Button onClick={() => void load()}>再読み込み</Button>
        </div>
      ) : data && stage && node ? (
        <>
          <PageHeader
            className="mb-0"
            back={back}
            eyebrow={
              <>
                {node.category ? <Badge>{node.category}</Badge> : null}
                <Badge variant={node.audience === "granted" ? "accent" : "default"}>
                  {stageAudienceLabel(node.audience)}
                </Badge>
                {node.status !== "published" ? (
                  <Badge variant={node.status === "archived" ? "danger" : "default"}>
                    {stageStatusLabel(node.status)}
                  </Badge>
                ) : null}
              </>
            }
            title={
              <span className="flex items-center gap-3">
                <StageIconBadge stage={{ id: stageId }} />
                <span className="min-w-0">{stage.title}</span>
              </span>
            }
            sub={<p className="break-all font-mono text-xs text-ink-3">{stage.slug}</p>}
            meta={
              <p className="text-[13px] text-ink-2">
                {sections.length} 単元 · 教材{" "}
                {sections.reduce((sum, section) => sum + section.lessonCount, 0)} 件 ·{" "}
                {data.tasks.length} 課題 · 目安 {stage.duration_hours ?? "—"} 時間 · 前提:{" "}
                {prerequisitesLabel(data.prerequisites)}
              </p>
            }
            actions={
              <>
                {node.audience === "granted" ? (
                  <Button onClick={() => setGrantOpen(true)}>ユーザーを割り当てる</Button>
                ) : null}
                {node.status === "published" ? (
                  <StaffEnrollButton stageId={stageId} onOpenAsLearner={shell.openStageAsLearner} />
                ) : null}
                <Button asChild variant="outline">
                  <a
                    href={`https://github.com/otomatty/stella/tree/main/packages/content/stages/${encodeURIComponent(stage.slug)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub で開く
                  </a>
                </Button>
              </>
            }
          />
          <Card className="flex flex-wrap gap-x-8 gap-y-3 p-4 text-[13px] tabular-nums">
            {node.audience === "granted" ? (
              <span>
                割り当て <strong>{node.granted_count}</strong>
              </span>
            ) : null}
            <span>
              受講中 <strong>{node.enrolled_count}</strong>
            </span>
            <span>
              人の確認待ち <WaitingCount count={waiting} />
            </span>
            {videos && videos.total > 0 ? (
              <span className="flex items-center gap-2">
                <span>
                  動画 <strong>{videos.published}</strong> / {videos.total} 本が最新
                </span>
                {videos.attention > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setAttentionTarget(videos.firstAttentionLessonId);
                      void navigate({ search: { tab: "outline" } });
                    }}
                  >
                    <Badge variant="warning">要確認 {videos.attention}</Badge>
                  </button>
                ) : null}
              </span>
            ) : null}
          </Card>
          {node.audience === "granted" ? (
            <StageOfferEditor key={stageId} stageId={stageId} />
          ) : null}
          <Tabs
            value={tab}
            onValueChange={(value) => void navigate({ search: { tab: parseStaffStageTab(value) } })}
          >
            <TabsList aria-label="ステージ詳細">
              <TabsTrigger value="tasks" count={data.tasks.length}>
                課題
              </TabsTrigger>
              <TabsTrigger value="outline">構成</TabsTrigger>
              <TabsTrigger value="learners">受講者</TabsTrigger>
            </TabsList>
            <TabsContent value="tasks">
              <TasksTab sections={sections} slug={stage.slug} stageId={stageId} />
            </TabsContent>
            <TabsContent value="outline">
              <OutlineTab
                sections={sections}
                stageId={stageId}
                focusLessonId={attentionTarget}
                onFocused={() => setAttentionTarget(null)}
              />
            </TabsContent>
            <TabsContent value="learners" forceMount hidden={tab !== "learners"}>
              {visited.stageId === stageId && visited.learners ? (
                <LearnersTab key={stageId} stageId={stageId} />
              ) : null}
            </TabsContent>
          </Tabs>
          <StageGrantEditor
            stageId={stageId}
            stageTitle={stage.title}
            open={grantOpen}
            onClose={() => setGrantOpen(false)}
            onSaved={() => void load()}
            stageTitleOf={(id) => data.nodes.find((candidate) => candidate.id === id)?.title}
          />
        </>
      ) : null}
    </PageContainer>
  );
}

function WaitingCount({ count }: { count: number }) {
  return count > 0 ? (
    <Badge variant="warning" className="tabular-nums">
      {count}
    </Badge>
  ) : (
    <span className="tabular-nums">0</span>
  );
}

const TASK_TABLE_HEADINGS = [
  "課題",
  "種別",
  "目安 (分)",
  "着手",
  "提出",
  "合格",
  "確認待ち",
] as const;

function TaskTableHeader() {
  return (
    <TableHeader>
      <TableRow>
        {TASK_TABLE_HEADINGS.map((title, index) => (
          <TableHead key={title} className={index >= 2 && index <= 6 ? "text-right" : ""}>
            {title}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
}

function StaffStageDetailSkeleton({ back, tab }: { back: ReactNode; tab: StaffStageTab }) {
  return (
    <div className="space-y-5">
      <span role="status" aria-busy="true" aria-live="polite" className="sr-only">
        ステージを読み込んでいます
      </span>
      <PageHeader
        className="mb-0"
        back={back}
        eyebrow={
          <>
            <Skeleton aria-hidden="true" className="h-5 w-16 rounded-full" />
            <Skeleton aria-hidden="true" className="h-5 w-12 rounded-full" />
          </>
        }
        title={
          <span aria-hidden="true" className="flex items-center gap-3">
            <span className="size-9 shrink-0 animate-pulse rounded-full border border-border bg-muted" />
            <span className="h-[22px] min-w-0 w-80 animate-pulse rounded-md bg-muted" />
          </span>
        }
        sub={
          <div aria-hidden="true" className="flex h-4 items-center">
            <Skeleton className="h-3 w-40 max-w-full" />
          </div>
        }
        meta={
          <div aria-hidden="true" className="flex h-[21px] items-center">
            <Skeleton className="h-3 w-[28rem] max-w-full" />
          </div>
        }
        actions={
          <>
            <Skeleton aria-hidden="true" className="h-7 w-36 rounded-full" />
            <Skeleton aria-hidden="true" className="h-8 w-28 rounded-full border border-border-2" />
          </>
        }
      />
      <Card
        aria-hidden="true"
        className="flex flex-wrap gap-x-8 gap-y-3 p-4 text-[13px] tabular-nums"
      >
        <div className="flex items-center gap-1">
          受講中 <Skeleton aria-hidden="true" className="h-3.5 w-4" />
        </div>
        <div className="flex items-center gap-1">
          人の確認待ち <Skeleton aria-hidden="true" className="h-3.5 w-4" />
        </div>
      </Card>
      <Tabs value={tab} aria-hidden="true">
        <TabsList aria-label="ステージ詳細">
          <TabsTrigger value="tasks" disabled className="disabled:opacity-100">
            課題
            <span
              aria-hidden="true"
              className="ml-0.5 h-4 w-6 animate-pulse rounded-full bg-muted"
            />
          </TabsTrigger>
          <TabsTrigger value="outline" disabled className="disabled:opacity-100">
            構成
          </TabsTrigger>
          <TabsTrigger value="learners" disabled className="disabled:opacity-100">
            受講者
          </TabsTrigger>
        </TabsList>
        {tab === "tasks" ? (
          <div className="mt-5 min-w-0 space-y-4">
            <FilterBar className="text-[13px] lg:gap-4">
              <FilterField
                label="種別"
                htmlFor="staff-task-kind"
                className="lg:[&>label]:text-[13px] lg:[&>label]:text-inherit"
              >
                <NativeSelect id="staff-task-kind" className="w-full sm:w-auto" size="sm" disabled>
                  <option value="all">すべて</option>
                  {Object.entries(TASK_KIND_LABELS).map(([kind, label]) => (
                    <option key={kind} value={kind}>
                      {label}
                    </option>
                  ))}
                </NativeSelect>
              </FilterField>
              <FilterField
                label="題か ID を検索"
                htmlFor="staff-task-query"
                className="lg:[&>label]:text-[13px] lg:[&>label]:text-inherit"
              >
                <Input id="staff-task-query" className="w-full sm:w-64 lg:w-full" disabled />
              </FilterField>
              <label
                className="col-span-2 flex items-center gap-2 py-1.5 sm:col-span-1"
                htmlFor="staff-task-waiting"
              >
                <input id="staff-task-waiting" type="checkbox" disabled />
                人の確認待ちがある課題だけ
              </label>
            </FilterBar>
            <Card className="min-w-0">
              <Table>
                <TaskTableHeader />
                <TableBody aria-hidden="true">
                  {["first-unit", "second-unit"].map((unit) => (
                    <Fragment key={unit}>
                      <TableRow className="bg-sunken">
                        <TableCell colSpan={TASK_TABLE_HEADINGS.length}>
                          <div className="flex h-[21px] items-center">
                            <Skeleton className="h-3.5 w-64 max-w-full" />
                          </div>
                        </TableCell>
                      </TableRow>
                      {["first-task", "second-task"].map((task) => (
                        <TableRow key={task}>
                          <TableCell>
                            <div className="flex h-5 items-center">
                              <Skeleton className="h-3.5 w-48 max-w-full" />
                            </div>
                            <div className="flex h-[21px] items-center">
                              <Skeleton className="h-2.5 w-14 max-w-full" />
                            </div>
                          </TableCell>
                          <TableCell>
                            <Skeleton className="h-3.5 w-10 max-w-full" />
                          </TableCell>
                          {TASK_TABLE_HEADINGS.slice(2).map((title) => (
                            <TableCell key={title} className="text-right">
                              <Skeleton className="ml-auto h-3.5 w-6 max-w-full" />
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </Fragment>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        ) : tab === "learners" ? (
          <div className="mt-5 space-y-4">
            <span className="text-sm text-brand">成績台帳で開く</span>
            <Card>
              <TableSkeleton headings={LEARNERS_TABLE_HEADINGS} cellContentClassName="h-20" />
            </Card>
          </div>
        ) : (
          <Card className="mt-5">
            <div className="flex items-center gap-3 p-4">
              <div className="flex h-[21px] items-center">
                <Skeleton className="h-3.5 w-36 max-w-full" />
              </div>
              <Skeleton className="h-3 w-32" />
            </div>
            <ul className="divide-y divide-border border-t border-border">
              {["w-40", "w-48", "w-36", "w-56"].map((width) => (
                <li key={width} className="flex min-h-11 items-center gap-2 px-4 py-3">
                  <Skeleton className="h-5 w-14 shrink-0 rounded-full" />
                  <Skeleton className={`h-3.5 max-w-full ${width}`} />
                </li>
              ))}
            </ul>
          </Card>
        )}
      </Tabs>
    </div>
  );
}

function TasksTab({
  sections,
  slug,
  stageId,
}: {
  sections: StaffStageSection[];
  slug: string;
  stageId: string;
}) {
  const [filter, setFilter] = useState<StaffTaskFilter>({
    kind: "all",
    waitingOnly: false,
    query: "",
  });
  const filtering = filter.kind !== "all" || filter.waitingOnly || filter.query.trim() !== "";
  const matches = sections.map((section) => ({
    ...section,
    visible: filterStaffStageTasks(section.tasks, filter),
  }));
  return (
    <div className="min-w-0 space-y-4">
      <FilterBar className="text-[13px] lg:gap-4">
        <FilterField
          label="種別"
          htmlFor="staff-task-kind"
          className="lg:[&>label]:text-[13px] lg:[&>label]:text-inherit"
        >
          <NativeSelect
            id="staff-task-kind"
            className="w-full sm:w-auto"
            size="sm"
            value={filter.kind}
            onChange={(event) =>
              setFilter({ ...filter, kind: event.target.value as TaskKind | "all" })
            }
          >
            <option value="all">すべて</option>
            {Object.entries(TASK_KIND_LABELS).map(([kind, label]) => (
              <option key={kind} value={kind}>
                {label}
              </option>
            ))}
          </NativeSelect>
        </FilterField>
        <FilterField
          label="題か ID を検索"
          htmlFor="staff-task-query"
          className="lg:[&>label]:text-[13px] lg:[&>label]:text-inherit"
        >
          <Input
            id="staff-task-query"
            className="w-full sm:w-64 lg:w-full"
            value={filter.query}
            onChange={(event) => setFilter({ ...filter, query: event.target.value })}
          />
        </FilterField>
        <label
          className="col-span-2 flex items-center gap-2 py-1.5 sm:col-span-1"
          htmlFor="staff-task-waiting"
        >
          <input
            id="staff-task-waiting"
            type="checkbox"
            checked={filter.waitingOnly}
            onChange={(event) => setFilter({ ...filter, waitingOnly: event.target.checked })}
          />
          人の確認待ちがある課題だけ
        </label>
      </FilterBar>
      <Card className="min-w-0">
        <Table>
          <TaskTableHeader />
          <TableBody>
            {matches
              .filter((section) => !filtering || section.visible.length > 0)
              .map((section) => (
                <Fragment key={section.section.id}>
                  <TableRow className="bg-sunken">
                    <TableCell colSpan={TASK_TABLE_HEADINGS.length} className="font-semibold">
                      {section.section.title} · 教材 {section.lessonCount} 件 ·{" "}
                      {section.tasks.length} 課題
                    </TableCell>
                  </TableRow>
                  {section.visible.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={TASK_TABLE_HEADINGS.length} className="text-ink-3">
                        この単元に課題はありません
                      </TableCell>
                    </TableRow>
                  ) : (
                    section.visible.map((task) => (
                      <TableRow key={task.id}>
                        <TableCell>
                          <Link
                            to="/stages/$stageId/tasks/$"
                            params={{ stageId, _splat: task.id }}
                            search={{ tab: "overview" }}
                            className="block max-w-72 whitespace-normal break-words font-medium text-brand hover:underline"
                          >
                            {task.title}
                          </Link>
                          <span className="font-mono text-[11px] text-ink-3">
                            {task.id.split(/[/:]/).at(-1)}
                          </span>
                        </TableCell>
                        <TableCell>{TASK_KIND_LABELS[task.kind]}</TableCell>
                        {[
                          task.estimatedMinutes,
                          task.counts.started,
                          task.counts.submitted,
                          task.counts.passed,
                        ].map((count, i) => (
                          <TableCell
                            key={["minutes", "started", "submitted", "passed"][i]}
                            className="text-right tabular-nums"
                          >
                            {count}
                          </TableCell>
                        ))}
                        <TableCell className="text-right">
                          <WaitingCount count={task.counts.waiting} />
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </Fragment>
              ))}
            {matches.every((section) => (filtering ? section.visible.length === 0 : false)) ? (
              <TableRow>
                <TableCell colSpan={TASK_TABLE_HEADINGS.length} className="text-ink-3">
                  該当する課題はありません
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
      </Card>
      <p className="break-words text-xs text-ink-3">
        課題を足す・直すときは{" "}
        <code className="break-all">
          packages/content/stages/{slug}/modules/&lt;単元&gt;/tasks/&lt;課題&gt;/
        </code>{" "}
        を PR で直す
      </p>
    </div>
  );
}

function OutlineTab({
  sections,
  stageId,
  focusLessonId,
  onFocused,
}: {
  sections: StaffStageSection[];
  stageId: string;
  focusLessonId: string | null;
  onFocused: () => void;
}) {
  useEffect(() => {
    if (!focusLessonId) return;
    const row = document.getElementById(`lesson-${focusLessonId}`);
    if (!row) return;
    const unit = row.closest("details");
    if (unit) unit.open = true;
    row.scrollIntoView({ block: "center" });
    row.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });
    onFocused();
  }, [focusLessonId, onFocused]);
  return (
    <div className="space-y-4">
      {sections.map((section) => (
        <Card key={section.section.id}>
          <details open>
            <summary className="cursor-pointer space-y-1 p-4 text-[13px] font-semibold">
              {section.section.title}
              <span className="ml-3 inline-block text-xs font-normal text-ink-3">
                教材 {section.lessonCount} 件 · {section.tasks.length} 課題 · 確認待ち{" "}
                {section.waiting}
              </span>
            </summary>
            <ul className="divide-y divide-border border-t border-border text-[13px]">
              {section.lessons.map((lesson) => (
                <li
                  key={lesson.id}
                  id={`lesson-${lesson.id}`}
                  className="flex flex-wrap items-center gap-2 px-4 py-3"
                >
                  <Badge>{LESSON_TYPE_LABELS[lesson.type] ?? "レッスン"}</Badge>
                  <VideoStatusBadge status={lessonVideoStatus(lesson)} />
                  <Link
                    to="/stages/$stageId/lessons/$lessonId"
                    params={{ stageId, lessonId: lesson.id }}
                    className="min-w-0 break-words font-medium text-brand hover:underline"
                  >
                    {lesson.title}
                  </Link>
                </li>
              ))}
              {section.tasks.map((task) => (
                <li key={task.id} className="flex flex-wrap items-center gap-2 px-4 py-3">
                  <Badge variant="accent">課題</Badge>
                  <Link
                    to="/stages/$stageId/tasks/$"
                    params={{ stageId, _splat: task.id }}
                    search={{ tab: "overview" }}
                    className="min-w-0 break-words font-medium text-brand hover:underline"
                  >
                    {task.title}
                  </Link>
                  <Badge>{TASK_KIND_LABELS[task.kind]}</Badge>
                  <span className="text-xs text-ink-3 tabular-nums">
                    提出 {task.counts.submitted} · 合格 {task.counts.passed}
                  </span>
                  {task.counts.waiting > 0 ? (
                    <Badge variant="warning">確認待ち {task.counts.waiting}</Badge>
                  ) : null}
                </li>
              ))}
              {section.lessons.length === 0 && section.tasks.length === 0 ? (
                <li className="p-4 text-ink-3">この単元に教材はありません</li>
              ) : null}
            </ul>
          </details>
        </Card>
      ))}
    </div>
  );
}

// タブの初回表示時にマウントし、取得済みの内容はタブを切り替えても保持する。
function useTabData<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let alive = true;
    load().then(
      (value) => {
        if (alive) {
          setData(value);
          setLoaded(true);
        }
      },
      (err) => {
        if (alive) setError(err instanceof Error ? err.message : "取得に失敗しました");
      },
    );
    return () => {
      alive = false;
    };
  }, [load]);
  return { data, error, loaded };
}

const LEARNERS_TABLE_HEADINGS = ["受講者", "状態", "教材", "課題", "完了"] as const;

function LearnersTab({ stageId }: { stageId: string }) {
  const load = useCallback(() => fetchStageGradebook(stageId), [stageId]);
  const { data, error, loaded } = useTabData<StageGradebook | null>(load);
  return (
    <div className="space-y-4">
      <Link to="/gradebook" className="text-sm text-brand hover:underline">
        成績台帳で開く
      </Link>
      {error ? (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      ) : !loaded ? (
        <Card>
          <TableSkeleton headings={LEARNERS_TABLE_HEADINGS} cellContentClassName="h-20" />
        </Card>
      ) : !data || data.rows.length === 0 ? (
        <p className="text-sm text-ink-3">まだ受講者はいません</p>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                {LEARNERS_TABLE_HEADINGS.map((title) => (
                  <TableHead key={title}>{title}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.rows.map((row) => {
                const c = row.completion;
                return (
                  <TableRow key={row.user_id}>
                    <TableCell>
                      <div className="font-medium">{row.display_name}</div>
                      <div className="text-xs text-ink-3">{row.email}</div>
                      <Link
                        to="/task-manual-completion"
                        search={{ stageId, userId: row.user_id }}
                        className="inline-flex min-h-11 items-center text-xs text-brand underline"
                      >
                        完了状態の変更
                      </Link>
                    </TableCell>
                    <TableCell>
                      {
                        { active: "受講中", completed: "完了", expired: "期限切れ" }[
                          row.enrollment_status
                        ]
                      }
                    </TableCell>
                    <TableCell className="tabular-nums">
                      {c ? `${c.completed_lessons}/${c.total_lessons}` : "—"}
                    </TableCell>
                    <TableCell className="tabular-nums">
                      {c ? `${c.passed_assignments}/${c.total_assignments}` : "—"}
                    </TableCell>
                    <TableCell>
                      {c?.has_certificate ? (
                        <Badge variant="success">発行済み</Badge>
                      ) : c?.met ? (
                        "達成"
                      ) : (
                        "未達成"
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  );
}
