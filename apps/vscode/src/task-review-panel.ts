import { FINDING_SEVERITY_LABELS, type LearnerAiFeedback } from "@stella/shared/review/ai-review";
import { TASK_STATUS_LABELS } from "@stella/shared/tasks/catalog";
import type { TaskManifest } from "@stella/shared/tasks/manifest";
import * as vscode from "vscode";
import { apiRequest } from "./api.js";
import { AuthSessionChanged, authSession, onDidChangeAuthSession } from "./auth.js";
import { escapeHtml } from "./markdown-html.js";
import { loadTask } from "./runner/run-task.js";
import { isInside, locateTask, workspaceRoots } from "./task-commands.js";
import { referencesHtml, sideColumn, trackTaskSidePanel } from "./task-panel.js";
import { type TaskReviewStatus, taskReviewStatusUrl } from "./task-state.js";
import { readDistribution } from "./task-submission.js";

export interface LearnerSubmissionView {
  attempt: number;
  submitted_at: string;
  verdict: "pass" | "resubmit" | "fail" | null;
  review_notes: string;
  ai_suggestions: unknown[];
  ai_feedback?: LearnerAiFeedback | null;
}

const VERDICT_LABELS = { pass: "合格", resubmit: "再提出", fail: "不合格" } as const;

function suggestionsOf(raw: unknown[]): { line: number; body: string }[] {
  return raw.flatMap((s) =>
    typeof s === "object" &&
    s !== null &&
    typeof (s as { body?: unknown }).body === "string" &&
    (s as { adopted?: unknown }).adopted === true
      ? [{ line: Number((s as { line?: unknown }).line) || 0, body: (s as { body: string }).body }]
      : [],
  );
}

function reviewHtml(status: TaskReviewStatus, review: LearnerSubmissionView | null): string {
  const parts = ["<section><h2>レビューの結果</h2>"];
  if (!status.latestSubmission || !review) {
    parts.push(
      `<p>${status.latestSubmission ? "提出の記録を読めませんでした。Web で確認してください。" : "まだ提出していません。"}</p>`,
    );
  } else if (!review.verdict) {
    parts.push(
      `<p>${review.attempt} 回目の提出: ${escapeHtml(TASK_STATUS_LABELS[status.status])}。結果が出たらここと Web に表示します。</p>`,
    );
  } else {
    parts.push(
      `<p class="verdict ${review.verdict}">${review.attempt} 回目の提出: ${VERDICT_LABELS[review.verdict]}</p>`,
    );
    if (review.review_notes.trim())
      parts.push(`<h3>総評</h3><pre class="notes">${escapeHtml(review.review_notes)}</pre>`);
    const suggestions = suggestionsOf(review.ai_suggestions);
    if (suggestions.length > 0)
      parts.push(
        `<h3>指摘</h3><ul>${suggestions.map((s) => `<li>${s.line > 0 ? `${s.line} 行目: ` : ""}${escapeHtml(s.body)}</li>`).join("")}</ul>`,
      );
    const feedback = review.ai_feedback;
    if (feedback) {
      parts.push(`<h3>AI の所見</h3><p>${escapeHtml(feedback.message)}</p>`);
      if (feedback.goodPoints.length > 0)
        parts.push(
          `<p>良かった点</p><ul>${feedback.goodPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>`,
        );
      if (feedback.nextSteps.length > 0)
        parts.push(
          `<p>次に試すこと</p><ul>${feedback.nextSteps.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>`,
        );
      if (feedback.findings.length > 0)
        parts.push(
          `<ul>${feedback.findings.map((f) => `<li><span class="badge">${FINDING_SEVERITY_LABELS[f.severity]}</span> <code>${escapeHtml(`${f.file}:${f.startLine}-${f.endLine}`)}</code> ${escapeHtml(f.comment)}</li>`).join("")}</ul>`,
        );
      if (feedback.notes && feedback.notes.length > 0)
        parts.push(
          `<p>あわせて直すと良いところ</p><ul>${feedback.notes.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>`,
        );
    }
  }
  parts.push("</section>");
  return parts.join("\n");
}

export function buildTaskReviewHtml(
  title: string,
  root: string,
  manifest: TaskManifest,
  status: TaskReviewStatus,
  review: LearnerSubmissionView | null,
): string {
  const args = encodeURIComponent(JSON.stringify([root]));
  const body = [
    `<h1>${escapeHtml(title)}</h1>`,
    referencesHtml(manifest.references),
    reviewHtml(status, review),
    `<p><a href="command:stella.showTaskReview?${args}">読み込み直す</a></p>`,
  ].join("\n");
  return `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline';" />
  <title>${escapeHtml(title)}</title>
  <style>
    body {
      font-family: var(--vscode-font-family);
      font-size: var(--vscode-font-size);
      color: var(--vscode-foreground);
      background: var(--vscode-editor-background);
      line-height: 1.6;
      padding: 1.25rem 1.5rem 2rem;
      max-width: 52rem;
    }
    h1 { font-size: 1.4em; margin-bottom: 0.25rem; }
    h2 { font-size: 1.15em; margin-top: 1.5rem; }
    h3 { font-size: 1em; margin: 0.5rem 0 0.25rem; }
    pre {
      overflow: auto;
      padding: 0.5rem 0.75rem;
      background: var(--vscode-textCodeBlock-background);
      border-radius: 4px;
    }
    pre.notes { white-space: pre-wrap; font-family: var(--vscode-font-family); }
    code, pre { font-family: var(--vscode-editor-font-family); font-size: 0.9em; }
    a { color: var(--vscode-textLink-foreground); }
    .meta { color: var(--vscode-descriptionForeground); }
    .verdict { font-weight: 600; }
    .verdict.pass { color: var(--vscode-testing-iconPassed); }
    .verdict.resubmit, .verdict.fail { color: var(--vscode-testing-iconFailed); }
    .badge {
      display: inline-block;
      padding: 0 0.4rem;
      border-radius: 3px;
      font-size: 0.85em;
      border: 1px solid currentColor;
    }
    ul, ol { padding-left: 1.4rem; }
  </style>
</head>
<body>
${body}
</body>
</html>`;
}

async function resolveTarget(
  requested: unknown,
): Promise<{ root: string; taskId: string; contentHash: string; manifest: TaskManifest }> {
  const root = typeof requested === "string" ? requested : await locateTask();
  if (!root || !workspaceRoots().some((owner) => isInside(root, owner)))
    throw new Error("ワークスペースの中の課題フォルダーを開いてください");
  const loaded = await loadTask(root);
  if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
  const receipt = await readDistribution(root);
  if (!receipt || receipt.taskId !== loaded.manifest.id)
    throw new Error(
      "LMS から配布した課題だけで使えます。Web の「VS Code で開く」から課題を開いてください",
    );
  return {
    root,
    taskId: receipt.taskId,
    contentHash: receipt.contentHash,
    manifest: loaded.manifest,
  };
}

async function reportErrors(work: () => Promise<void>): Promise<void> {
  try {
    await work();
  } catch (error) {
    // 接続が変わってやめた処理は知らせない (パネルは閉じており、前の受講者の応答は捨てた)。
    if (error instanceof AuthSessionChanged) return;
    void vscode.window.showErrorMessage(error instanceof Error ? error.message : String(error));
  }
}

let panel: vscode.WebviewPanel | undefined;

async function showTaskReview(requested: unknown): Promise<void> {
  const session = authSession();
  const { root, taskId, contentHash, manifest } = await resolveTarget(requested);
  const status = await apiRequest<TaskReviewStatus>(taskReviewStatusUrl(taskId, contentHash), {
    session,
  });
  if (session !== authSession()) return;
  let review: LearnerSubmissionView | null = null;
  if (status.latestSubmission) {
    try {
      const response = await apiRequest<{ row: LearnerSubmissionView }>(
        `/api/submissions/${encodeURIComponent(status.latestSubmission.id)}`,
        { session },
      );
      review = response.row;
    } catch (error) {
      if (error instanceof AuthSessionChanged) throw error;
    }
  }
  if (session !== authSession()) return;
  const title = `レビューの結果: ${manifest.title}`;
  if (!panel) {
    panel = vscode.window.createWebviewPanel("stella.taskReview", title, sideColumn(), {
      enableScripts: false,
      localResourceRoots: [],
      enableCommandUris: ["stella.showTaskReview"],
    });
    trackTaskSidePanel(panel);
    panel.onDidDispose(() => {
      panel = undefined;
    });
  } else {
    panel.title = title;
    panel.reveal(sideColumn(), true);
  }
  panel.webview.html = buildTaskReviewHtml(manifest.title, root, manifest, status, review);
}

export function registerTaskReviewPanel(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    onDidChangeAuthSession(() => panel?.dispose()),
    vscode.commands.registerCommand("stella.showTaskReview", (root?: unknown) =>
      reportErrors(() => showTaskReview(root)),
    ),
  );
}
