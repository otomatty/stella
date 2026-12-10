import type {
  ArticleAudienceGroup,
  ArticleEditView,
  ArticleStatus,
} from "@stella/shared/articles/article-api";
import { ARTICLE_PACKAGE_LIMITS } from "@stella/shared/articles/article-package";
import { Link, useBlocker, useNavigate } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState } from "react";
import { toast } from "sonner";
import { ArticlePasteDialog } from "@/components/learner/articles/ArticlePasteDialog";
import { ArticleQuestionCard } from "@/components/learner/articles/ArticleQuestionCard";
import { ExplanationMarkdown } from "@/components/learner/ExplanationMarkdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  articleIssues,
  audienceGroupChoices,
  type EditorState,
  editorAudience,
  editorContent,
  editorSnapshot,
  editorStateFromView,
  emptyEditorState,
  hiddenSelectedGroups,
  newQuestion,
  parseTags,
} from "@/lib/article-editor";
import {
  articleSaveError,
  createArticle,
  deleteMyArticle,
  fetchArticleForEdit,
  listArticleAudienceGroups,
  saveArticle,
} from "@/lib/articles-api";
import { articleStatusLabel } from "@/lib/articles-view";

const limits = ARTICLE_PACKAGE_LIMITS;

type Dialogs = "publish" | "withdraw" | "delete" | "paste" | null;

interface Meta {
  status: ArticleStatus;
  revision: number;
  withdrawnByAdmin: boolean;
  withdrawReason: string | null;
}

/** `/articles/new` (articleId なし) と `/articles/$articleId/edit` の両方で使う。 */
export function ArticleEditor({ articleId }: { articleId?: string }) {
  const [view, setView] = useState<ArticleEditView | null>(null);
  const [groups, setGroups] = useState<ArticleAudienceGroup[] | null>(null);
  const [error, setError] = useState<"missing" | "failed" | null>(null);
  const [load, setLoad] = useState(0);

  // biome-ignore lint/correctness/useExhaustiveDependencies: 読み込み直しの合図で取り直す。
  useEffect(() => {
    setView(null);
    setGroups(null);
    setError(null);
    const controller = new AbortController();
    const { signal } = controller;
    const fail = (cause: unknown) => {
      if (signal.aborted) return;
      const status = (cause as { status?: number } | null)?.status;
      setError(status === 404 ? "missing" : "failed");
    };
    void listArticleAudienceGroups(signal).then((data) => {
      if (!signal.aborted) setGroups(data);
    }, fail);
    if (articleId) {
      void fetchArticleForEdit(articleId, signal).then((data) => {
        if (!signal.aborted) setView(data);
      }, fail);
    }
    return () => controller.abort();
  }, [articleId, load]);

  if (error === "missing") return <p role="alert">記事が見つかりません</p>;
  if (error === "failed") return <p role="alert">記事を読み込めませんでした</p>;
  if (!groups || (articleId && !view)) {
    return (
      <p role="status" className="text-sm text-ink-3">
        記事を読み込んでいます
      </p>
    );
  }
  return (
    <EditorForm
      key={`${articleId ?? "new"}-${load}`}
      articleId={articleId}
      view={view}
      groups={groups}
      onReload={() => setLoad((previous) => previous + 1)}
    />
  );
}

function EditorForm({
  articleId,
  view,
  groups,
  onReload,
}: {
  articleId?: string;
  view: ArticleEditView | null;
  groups: ArticleAudienceGroup[];
  onReload: () => void;
}) {
  const uid = useId();
  const navigate = useNavigate();
  const [state, setState] = useState<EditorState>(() =>
    view ? editorStateFromView(view) : emptyEditorState(),
  );
  const [id, setId] = useState(articleId ?? null);
  const [meta, setMeta] = useState<Meta>({
    status: view?.status ?? "draft",
    revision: view?.revision ?? 0,
    withdrawnByAdmin: view?.withdrawnByAdmin ?? false,
    withdrawReason: view?.withdrawReason ?? null,
  });
  const [busy, setBusy] = useState(false);
  const [creating, setCreating] = useState(false);
  const locked = busy || creating;
  const [conflict, setConflict] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [dialog, setDialog] = useState<Dialogs>(null);
  const [ownWords, setOwnWords] = useState(false);
  const [tab, setTab] = useState<"edit" | "preview">("edit");

  const saved = useRef(editorSnapshot(state));
  const bypass = useRef(false);
  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);
  const dirty = editorSnapshot(state) !== saved.current;
  const dirtyRef = useRef(dirty);
  dirtyRef.current = dirty;

  useBlocker({
    shouldBlockFn: () => {
      if (bypass.current || !dirtyRef.current) return false;
      return !window.confirm("保存していない変更があります。このページを離れますか？");
    },
    enableBeforeUnload: () => !bypass.current && dirtyRef.current,
  });

  const issues = articleIssues(state);
  const published = meta.status === "published";
  const canPublish = meta.status !== "published" && !meta.withdrawnByAdmin;
  const choices = audienceGroupChoices(groups, state.groupIds);
  const hiddenGroups = hiddenSelectedGroups(groups, state.groupIds);
  const tagCount = parseTags(state.tagsText).length;
  const saveIssues = published ? issues.publish : issues.draft;

  function patch(update: Partial<EditorState>) {
    setState((previous) => ({ ...previous, ...update }));
    // 前回の保存エラーは、入力を変えたら消す (版の衝突は読み込み直すまで残す)。
    setMessage(null);
  }

  function goToEdit(articleIdToOpen: string) {
    if (!mountedRef.current) return;
    bypass.current = true;
    void navigate({
      to: "/articles/$articleId/edit",
      params: { articleId: articleIdToOpen },
      replace: true,
    });
  }

  async function submit(status?: ArticleStatus) {
    if (busy || creating) return;
    setBusy(true);
    if (id === null) setCreating(true);
    setConflict(false);
    setMessage(null);
    const content = editorContent(state);
    const audience = editorAudience(state);
    const snapshot = editorSnapshot(state);
    let currentId = id;
    let revision = meta.revision;
    let created = false;
    const withdrawOnly = status === "withdrawn" && currentId !== null;
    try {
      if (!currentId) {
        const result = await createArticle({ content, ...audience });
        currentId = result.id;
        revision = result.revision;
        created = true;
        setId(currentId);
        saved.current = snapshot;
        setMeta((previous) => ({ ...previous, revision }));
      }
      let nextStatus = meta.status;
      if (!created || status) {
        // 取り下げは状態だけを送る。編集中の内容は保存しない。
        const result = await saveArticle(
          currentId,
          withdrawOnly
            ? { revision, status }
            : {
                revision,
                content,
                ...audience,
                ...(status ? { status } : {}),
                ...(status === "published" ? { ownWords: true } : {}),
              },
        );
        revision = result.revision;
        nextStatus = result.status;
      }
      if (!withdrawOnly) saved.current = snapshot;
      setMeta((previous) => ({ ...previous, revision, status: nextStatus }));
      setDialog(null);
      toast.success(
        status === "published"
          ? "公開しました"
          : status === "withdrawn"
            ? "取り下げました"
            : "保存しました",
      );
      if (created) goToEdit(currentId);
    } catch (cause) {
      const failure = articleSaveError(cause);
      setDialog(null);
      if (created && currentId) {
        // 作成までは済んでいる。編集の画面へ移り、続きの失敗は通知で伝える。
        toast.error(failure.kind === "conflict" ? "保存できませんでした" : failure.message);
        goToEdit(currentId);
        return;
      }
      if (failure.kind === "conflict") setConflict(true);
      else setMessage(failure.message);
    } finally {
      setBusy(false);
      // 作成済みなら編集画面へ移るまで入力を止めたままにする。
      if (!created) setCreating(false);
    }
  }

  async function remove() {
    if (!id || busy || creating) return;
    setBusy(true);
    try {
      await deleteMyArticle(id);
      bypass.current = true;
      void navigate({ to: "/articles/mine" });
    } catch {
      setDialog(null);
      setMessage("削除できませんでした");
    } finally {
      setBusy(false);
    }
  }

  function toggleGroup(groupId: string, on: boolean) {
    patch({
      groupIds: on
        ? [...state.groupIds, groupId]
        : state.groupIds.filter((value) => value !== groupId),
    });
  }

  const preview = (
    <div className="min-w-0 space-y-2 rounded-xl border border-border bg-card p-4">
      <h2 className="text-sm font-semibold text-ink-2">プレビュー</h2>
      {state.body.trim() ? (
        <ExplanationMarkdown bookContent>{state.body}</ExplanationMarkdown>
      ) : (
        <p className="text-sm text-ink-3">本文を書くとここに表示されます</p>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">{id ? "記事を編集" : "記事を書く"}</h1>
        <div className="flex items-center gap-2">
          <Badge variant={published ? "success" : "default"}>
            {articleStatusLabel[meta.status]}
          </Badge>
          <Link to="/articles/mine" className="text-sm text-brand underline">
            自分の記事に戻る
          </Link>
        </div>
      </div>

      <div className="space-y-1 rounded-md border border-border bg-sunken p-3 text-sm">
        <p>
          本文はあなた自身の言葉で書いてください。構成のたたき台や問題の案は、Claude
          のスキルで作れます。
        </p>
        <p className="flex flex-wrap gap-x-4">
          <a href="/skills/stella-article-outline.zip" download className="text-brand underline">
            たたき台のスキル (zip)
          </a>
          <a href="/skills/stella-article-quiz.zip" download className="text-brand underline">
            問題の案のスキル (zip)
          </a>
        </p>
        <p>
          Claude アプリの設定のスキルから zip をアップロードします。
          <a
            href="https://support.claude.com/en/articles/12512180-use-skills-in-claude"
            target="_blank"
            rel="noreferrer"
            className="text-brand underline"
          >
            Use Skills in Claude
          </a>
        </p>
      </div>

      {meta.withdrawnByAdmin && (
        <div role="alert" className="space-y-1 rounded-md border border-danger p-3 text-sm">
          <p className="font-semibold text-danger">管理者が取り下げました</p>
          {meta.withdrawReason && <p className="break-words">{meta.withdrawReason}</p>}
          <p>この記事は再公開できません。編集と削除はできます。</p>
        </div>
      )}

      {conflict && (
        <div role="alert" className="space-y-2 rounded-md border border-danger p-3 text-sm">
          <p>ほかの画面で更新されました。読み込み直してください。</p>
          <p className="text-ink-3">読み込み直すと、入力中の内容は消えます。</p>
          <Button size="sm" variant="outline" onClick={onReload}>
            読み込み直す
          </Button>
        </div>
      )}

      <div role="tablist" aria-label="表示" className="flex gap-2 lg:hidden">
        {(
          [
            ["edit", "書く"],
            ["preview", "プレビュー"],
          ] as const
        ).map(([key, label]) => (
          <Button
            key={key}
            role="tab"
            size="sm"
            aria-selected={tab === key}
            variant={tab === key ? "primary" : "outline"}
            onClick={() => setTab(key)}
          >
            {label}
          </Button>
        ))}
      </div>

      <fieldset disabled={creating} className="contents">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className={tab === "edit" ? "space-y-4" : "hidden space-y-4 lg:block"}>
            <Field
              id={`${uid}-title`}
              label="題"
              count={state.title.length}
              max={limits.maxTitleLength}
            >
              <Input
                id={`${uid}-title`}
                value={state.title}
                onChange={(event) => patch({ title: event.target.value })}
              />
            </Field>
            <Field
              id={`${uid}-summary`}
              label="要約"
              count={state.summary.length}
              max={limits.maxSummaryLength}
            >
              <Textarea
                id={`${uid}-summary`}
                value={state.summary}
                onChange={(event) => patch({ summary: event.target.value })}
              />
            </Field>
            <fieldset className="space-y-2">
              <legend className="mb-1.5 text-xs font-medium text-ink-2">
                要点 ({limits.minKeyPoints}〜{limits.maxKeyPoints} 個)
              </legend>
              {state.keyPoints.map((point, i) => (
                // 要点には ID が無く、順番が識別子。
                // biome-ignore lint/suspicious/noArrayIndexKey: 並べ替えのない順序つきの欄。
                <div key={i} className="flex items-center gap-2">
                  <Input
                    value={point}
                    aria-label={`要点 ${i + 1}`}
                    onChange={(event) =>
                      patch({
                        keyPoints: state.keyPoints.map((value, at) =>
                          at === i ? event.target.value : value,
                        ),
                      })
                    }
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={state.keyPoints.length <= limits.minKeyPoints}
                    aria-label={`要点 ${i + 1} を消す`}
                    onClick={() =>
                      patch({ keyPoints: state.keyPoints.filter((_, at) => at !== i) })
                    }
                  >
                    消す
                  </Button>
                </div>
              ))}
              <Button
                size="sm"
                variant="outline"
                disabled={state.keyPoints.length >= limits.maxKeyPoints}
                onClick={() => patch({ keyPoints: [...state.keyPoints, ""] })}
              >
                要点を足す
              </Button>
            </fieldset>
            <Field
              id={`${uid}-body`}
              label="本文 (Markdown)"
              count={state.body.length}
              max={limits.maxBodyLength}
            >
              <Textarea
                id={`${uid}-body`}
                className="min-h-80 font-mono"
                value={state.body}
                onChange={(event) => patch({ body: event.target.value })}
              />
            </Field>
            {issues.markers > 0 && (
              <p role="status" className="text-sm text-warning">
                「〔ここに書く〕」があと {issues.markers}{" "}
                か所残っています。残っていると公開できません。
              </p>
            )}
            <div>
              <label
                htmlFor={`${uid}-tags`}
                className="mb-1.5 block text-xs font-medium text-ink-2"
              >
                タグ (コンマ区切り、{limits.maxTags} 個まで。今 {tagCount} 個)
              </label>
              <Input
                id={`${uid}-tags`}
                value={state.tagsText}
                onChange={(event) => patch({ tagsText: event.target.value })}
              />
            </div>
          </div>
          <div className={tab === "preview" ? "" : "hidden lg:block"}>{preview}</div>
        </div>

        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">
              問題 ({state.questions.length} 問。公開には {limits.minQuestions}〜
              {limits.maxQuestions} 問)
            </h2>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setDialog("paste")}>
                問題を貼り付ける
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={state.questions.length >= limits.maxQuestions}
                onClick={() =>
                  patch({ questions: [...state.questions, newQuestion(state.questions)] })
                }
              >
                問題を足す
              </Button>
            </div>
          </div>
          {state.questions.length === 0 ? (
            <p className="text-sm text-ink-3">まだ問題がありません</p>
          ) : (
            <ol className="space-y-3">
              {state.questions.map((question, index) => (
                <ArticleQuestionCard
                  key={question.id}
                  question={question}
                  index={index}
                  total={state.questions.length}
                  onChange={(next) =>
                    patch({
                      questions: state.questions.map((item, at) => (at === index ? next : item)),
                    })
                  }
                  onMove={(direction) => {
                    const questions = [...state.questions];
                    const target = index + direction;
                    [questions[index], questions[target]] = [questions[target], questions[index]];
                    patch({ questions });
                  }}
                  onRemove={() =>
                    patch({ questions: state.questions.filter((_, at) => at !== index) })
                  }
                />
              ))}
            </ol>
          )}
        </section>

        <fieldset className="space-y-2 rounded-xl border border-border bg-card p-4">
          <legend className="px-1 text-sm font-semibold">公開範囲</legend>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name={`${uid}-audience`}
              checked={state.audience === "app"}
              onChange={() => patch({ audience: "app" })}
            />
            全体 (有効な利用者全員)
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name={`${uid}-audience`}
              checked={state.audience === "groups"}
              onChange={() => patch({ audience: "groups" })}
            />
            グループ
          </label>
          {state.audience === "groups" &&
            (choices.length === 0 ? (
              <p className="pl-6 text-sm text-ink-3">記事を出せるグループがありません</p>
            ) : (
              <ul className="space-y-1 pl-6">
                {choices.map((group) => (
                  <li key={group.id}>
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={state.groupIds.includes(group.id)}
                        onChange={(event) => toggleGroup(group.id, event.target.checked)}
                      />
                      {group.name}
                    </label>
                  </li>
                ))}
              </ul>
            ))}
          {state.audience === "groups" && hiddenGroups.length > 0 && (
            <p role="status" className="pl-6 text-sm text-warning">
              このグループではあなたを仲間の一覧に出していませんが、記事を出すと作者名が読者に見えます。
            </p>
          )}
        </fieldset>
      </fieldset>

      {(saveIssues.length > 0 || (canPublish && issues.publish.length > 0)) && (
        <div className="space-y-2 rounded-md border border-border bg-sunken p-3 text-sm">
          {saveIssues.length > 0 && (
            <>
              <p className="font-semibold">
                {published ? "保存できない理由" : "下書きを保存できない理由"}
              </p>
              <ul className="list-disc space-y-0.5 break-words pl-5 text-danger">
                {saveIssues.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
            </>
          )}
          {!published && canPublish && issues.publish.length > 0 && (
            <>
              <p className="font-semibold">公開できない理由</p>
              <ul className="list-disc space-y-0.5 break-words pl-5">
                {issues.publish.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
      {message && (
        <p role="alert" className="break-words text-sm text-danger">
          {message}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          disabled={locked || saveIssues.length > 0 || !state.title.trim()}
          onClick={() => void submit()}
        >
          {meta.status === "draft" ? "下書きを保存" : "変更を保存"}
        </Button>
        {canPublish && (
          <Button
            variant="primary"
            disabled={locked || issues.publish.length > 0}
            onClick={() => {
              setOwnWords(false);
              setDialog("publish");
            }}
          >
            公開する
          </Button>
        )}
        {published && (
          <Button variant="outline" disabled={locked} onClick={() => setDialog("withdraw")}>
            取り下げる
          </Button>
        )}
        {id && (
          <Button variant="outline" asChild>
            <Link to="/articles/$articleId" params={{ articleId: id }}>
              読者の画面で確かめる
            </Link>
          </Button>
        )}
        {id && (
          <Button variant="destructive" disabled={locked} onClick={() => setDialog("delete")}>
            削除する
          </Button>
        )}
        {dirty && <span className="text-xs text-ink-3">保存していない変更があります</span>}
      </div>

      <ArticlePasteDialog
        open={dialog === "paste"}
        existing={state.questions}
        onClose={() => setDialog(null)}
        onAdd={(questions) => patch({ questions: [...state.questions, ...questions] })}
      />
      <Dialog
        open={dialog === "publish"}
        onOpenChange={(open) => !open && !busy && setDialog(null)}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>記事を公開する</DialogTitle>
            <DialogDescription>
              {state.audience === "app" ? "全体に公開します。" : "選んだグループに公開します。"}
              公開すると作者名が読者に見えます。
            </DialogDescription>
          </DialogHeader>
          <label className="flex items-start gap-2 px-6 text-sm">
            <input
              type="checkbox"
              className="mt-1"
              checked={ownWords}
              onChange={(event) => setOwnWords(event.target.checked)}
            />
            本文は自分の言葉で書きました (AI に本文を書かせていません)
          </label>
          <DialogFooter>
            <Button variant="outline" disabled={locked} onClick={() => setDialog(null)}>
              やめる
            </Button>
            <Button
              variant="primary"
              disabled={!ownWords || locked}
              onClick={() => void submit("published")}
            >
              {busy ? "公開中" : "公開する"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={dialog === "withdraw"}
        onOpenChange={(open) => !open && !busy && setDialog(null)}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>記事を取り下げる</DialogTitle>
            <DialogDescription>
              読者から読めなくなります。あとでもう一度公開できます。
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" disabled={locked} onClick={() => setDialog(null)}>
              やめる
            </Button>
            <Button variant="primary" disabled={locked} onClick={() => void submit("withdrawn")}>
              取り下げる
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={dialog === "delete"} onOpenChange={(open) => !open && !busy && setDialog(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>記事を削除する</DialogTitle>
            <DialogDescription>
              記事を削除すると、読者の進み具合と復習の問題も消えます。
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" disabled={locked} onClick={() => setDialog(null)}>
              やめる
            </Button>
            <Button variant="destructive" disabled={locked} onClick={() => void remove()}>
              削除する
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Field({
  id,
  label,
  count,
  max,
  children,
}: {
  id: string;
  label: string;
  count: number;
  max: number;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between text-xs font-medium text-ink-2">
        <label htmlFor={id}>{label}</label>
        <span className={count > max ? "text-danger" : "text-ink-3"}>
          {count} / {max}
        </span>
      </div>
      {children}
    </div>
  );
}
