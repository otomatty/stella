import type { BookImportPreview } from "@stella/shared/books/book-api";
import { useNavigate } from "@tanstack/react-router";
import { type DragEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ApiClientError } from "@/lib/api-client";
import { importBook } from "@/lib/books-api";
import { bookFileJsonError, bookFileSizeError, bookImportChanges } from "@/lib/books-view";
import { cn } from "@/lib/utils";

function importErrors(error: unknown): string[] {
  if (error instanceof ApiClientError) {
    if (error.status === 429) return ["少し待ってからもう一度"];
    const data = error.data;
    if (error.status === 400 && data && typeof data === "object" && "errors" in data) {
      if (Array.isArray(data.errors)) {
        const messages = data.errors.filter(
          (message): message is string => typeof message === "string",
        );
        if (messages.length) return messages.slice(0, 10);
      }
    }
  }
  return ["本を取り込めませんでした"];
}

type ImportState =
  | { status: "checking" }
  | { status: "invalid"; errors: string[] }
  | { status: "ready"; text: string; preview: BookImportPreview };

export function BookImport({
  dropZone,
  trigger,
  onImported,
}: {
  dropZone?: (chooseFile: () => void) => ReactNode;
  trigger?: (chooseFile: () => void) => ReactNode;
  onImported?: (id: string) => void;
}) {
  const navigate = useNavigate();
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
    if (state || !files?.length) return;
    returnFocus.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (files.length !== 1) {
      setState({ status: "invalid", errors: ["ファイルを 1 つ選んでください"] });
      return;
    }
    const file = files[0];
    const sizeError = bookFileSizeError(file.size);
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
      const error = bookFileJsonError(text);
      if (error) {
        setState({ status: "invalid", errors: [error] });
        return;
      }
      const preview = await importBook(text, true, controller.signal);
      if (!controller.signal.aborted) setState({ status: "ready", text, preview });
    } catch (error) {
      if (!controller.signal.aborted) setState({ status: "invalid", errors: importErrors(error) });
    }
  }

  async function save() {
    if (saving || state?.status !== "ready") return;
    setSaving(true);
    setSaveErrors([]);
    const controller = new AbortController();
    request.current = controller;
    try {
      const { id } = await importBook(state.text, false, controller.signal);
      if (controller.signal.aborted) return;
      close();
      onImported?.(id);
      await navigate({ to: "/books/$bookId", params: { bookId: id } });
    } catch (error) {
      if (!controller.signal.aborted) setSaveErrors(importErrors(error));
    } finally {
      if (!controller.signal.aborted) setSaving(false);
    }
  }

  function onDrop(event: DragEvent) {
    if (!event.dataTransfer.types.includes("Files")) return;
    event.preventDefault();
    dragDepth.current = 0;
    setDragging(false);
    void check(event.dataTransfer.files);
  }

  const chooseFile = () => input.current?.click();
  const preview = state?.status === "ready" ? state.preview : undefined;
  const errors = state?.status === "invalid" ? state.errors : saveErrors;

  return (
    <>
      <input
        ref={input}
        type="file"
        accept=".json,application/json"
        hidden
        onChange={(event) => {
          void check(event.currentTarget.files);
          event.currentTarget.value = "";
        }}
      />
      {trigger?.(chooseFile)}
      {dropZone && (
        <section
          aria-label="本の取り込み"
          className={cn(
            "min-h-full rounded-xl outline-2 outline-offset-4 outline-transparent",
            dragging && "outline-brand shadow-lg",
          )}
          onDragEnter={(event) => {
            if (!event.dataTransfer.types.includes("Files")) return;
            event.preventDefault();
            dragDepth.current++;
            setDragging(true);
          }}
          onDragOver={(event) => {
            if (event.dataTransfer.types.includes("Files")) event.preventDefault();
          }}
          onDragLeave={() => {
            dragDepth.current = Math.max(0, dragDepth.current - 1);
            if (!dragDepth.current) setDragging(false);
          }}
          onDrop={onDrop}
        >
          {dropZone(chooseFile)}
        </section>
      )}
      <Dialog
        open={state !== null}
        onOpenChange={(open) => {
          if (!open && !saving) close();
        }}
      >
        <DialogContent
          className="max-w-lg overflow-y-auto"
          onCloseAutoFocus={(event) => {
            if (returnFocus.current?.isConnected) {
              event.preventDefault();
              returnFocus.current.focus();
            }
          }}
        >
          <DialogHeader>
            <DialogTitle>取り込みの確認</DialogTitle>
            <DialogDescription className="break-words">
              {preview?.title ?? "本のファイルを確認します"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 break-words px-6 text-sm">
            {state?.status === "checking" && <p role="status">ファイルを確認しています</p>}
            {preview && (
              <>
                <p>
                  {preview.chapterCount} 章・問題 {preview.questionCount} 問
                </p>
                {preview.changes && (
                  <>
                    <ul className="list-disc space-y-1 pl-5">
                      {bookImportChanges(preview).map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    {preview.changes.removedChapters > 0 && <p>その章の進み具合も消えます</p>}
                  </>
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
                {saving ? "取り込み中" : preview.mode === "update" ? "更新する" : "追加する"}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
