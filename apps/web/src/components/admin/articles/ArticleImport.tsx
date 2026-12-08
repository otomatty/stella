import type { ArticleImportPreview } from "@stella/shared/articles/article-api";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { articleImportErrors, importArticle } from "@/lib/articles-api";
import {
  articleFileSizeError,
  articleImportChanges,
  articleImportPublishedNotice,
} from "@/lib/articles-view";
import { cn } from "@/lib/utils";

type ImportState =
  | { status: "checking" }
  | { status: "invalid"; errors: string[] }
  | { status: "ready"; text: string; preview: ArticleImportPreview };

export function ArticleImport({
  disabled,
  onImported,
  children,
}: {
  disabled: boolean;
  onImported: () => void;
  children: (chooseFile: () => void) => ReactNode;
}) {
  const input = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const request = useRef<AbortController | null>(null);
  const dragDepth = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [state, setState] = useState<ImportState | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveErrors, setSaveErrors] = useState<string[]>([]);

  useEffect(() => () => request.current?.abort(), []);

  function close() {
    request.current?.abort();
    request.current = null;
    setState(null);
    setSaving(false);
    setSaveErrors([]);
  }

  async function check(files: FileList | null) {
    if (disabled || state || request.current || !files?.length) return;
    returnFocus.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (files.length !== 1) {
      setState({ status: "invalid", errors: ["ファイルを 1 つ選んでください"] });
      return;
    }
    const file = files[0];
    const sizeError = articleFileSizeError(file.size);
    if (sizeError) {
      setState({ status: "invalid", errors: [sizeError] });
      return;
    }
    const controller = new AbortController();
    request.current = controller;
    setState({ status: "checking" });
    try {
      const text = await file.text();
      if (controller.signal.aborted) return;
      const preview = await importArticle(text, true, controller.signal);
      if (!controller.signal.aborted) setState({ status: "ready", text, preview });
    } catch (error) {
      if (!controller.signal.aborted)
        setState({ status: "invalid", errors: articleImportErrors(error) });
    } finally {
      if (request.current === controller) request.current = null;
    }
  }

  async function save() {
    if (request.current || state?.status !== "ready") return;
    const controller = new AbortController();
    request.current = controller;
    setSaving(true);
    setSaveErrors([]);
    try {
      await importArticle(state.text, false, controller.signal);
      if (controller.signal.aborted) return;
      close();
      onImported();
    } catch (error) {
      if (!controller.signal.aborted) setSaveErrors(articleImportErrors(error));
    } finally {
      if (!controller.signal.aborted) {
        request.current = null;
        setSaving(false);
      }
    }
  }

  const preview = state?.status === "ready" ? state.preview : undefined;
  const publishedNotice = preview && articleImportPublishedNotice(preview);
  const errors = state?.status === "invalid" ? state.errors : saveErrors;

  return (
    <>
      <input
        ref={input}
        type="file"
        accept=".stellaarticle.json,.json,application/json"
        hidden
        onChange={(event) => {
          void check(event.currentTarget.files);
          event.currentTarget.value = "";
        }}
      />
      <section
        aria-label="記事の取り込み"
        className={cn(
          "min-h-full rounded-xl outline-2 outline-offset-4 outline-transparent",
          dragging && "outline-brand shadow-lg",
        )}
        onDragEnter={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return;
          event.preventDefault();
          dragDepth.current++;
          if (!disabled && !state) setDragging(true);
        }}
        onDragOver={(event) => {
          if (event.dataTransfer.types.includes("Files")) event.preventDefault();
        }}
        onDragLeave={() => {
          dragDepth.current = Math.max(0, dragDepth.current - 1);
          if (!dragDepth.current) setDragging(false);
        }}
        onDrop={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return;
          event.preventDefault();
          dragDepth.current = 0;
          setDragging(false);
          void check(event.dataTransfer.files);
        }}
      >
        {children(() => input.current?.click())}
      </section>
      <Dialog
        open={state !== null}
        onOpenChange={(open) => {
          if (!open && !saving) close();
        }}
      >
        <DialogContent
          className="max-w-lg overflow-y-auto"
          onCloseAutoFocus={(event) => {
            if (!returnFocus.current?.isConnected) return;
            event.preventDefault();
            returnFocus.current.focus();
          }}
        >
          <DialogHeader>
            <DialogTitle>取り込みの確認</DialogTitle>
            <DialogDescription className="break-words">
              {preview?.title ?? "記事ファイルを確認します"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 break-words px-6 text-sm">
            {state?.status === "checking" && <p role="status">ファイルを確認しています</p>}
            {preview && (
              <>
                <p>
                  {preview.mode === "create" ? "下書きとして追加" : "既存の記事を更新"}
                  {" · "}問題 {preview.questionCount} 問 · 本文{" "}
                  {preview.bodyLength.toLocaleString("ja-JP")} 文字
                </p>
                {publishedNotice && <p className="rounded-md bg-sunken p-3">{publishedNotice}</p>}
                {preview.changes && (
                  <ul className="list-disc space-y-1 pl-5">
                    {articleImportChanges(preview).map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
                {preview.warnings.length > 0 && (
                  <div className="rounded-md border border-border bg-sunken p-3">
                    <p className="font-semibold">注意</p>
                    <ul className="list-disc space-y-1 pl-5">
                      {[...new Set(preview.warnings)].map((warning) => (
                        <li key={warning}>{warning}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
            {errors.length > 0 && (
              <ul role="alert" className="list-disc space-y-1 pl-5 text-danger">
                {[...new Set(errors)].map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" disabled={saving} onClick={close}>
              閉じる
            </Button>
            {preview && (
              <Button variant="primary" disabled={saving} onClick={() => void save()}>
                {saving ? "取り込み中" : "取り込む"}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
