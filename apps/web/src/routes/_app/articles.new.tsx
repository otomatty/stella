import { createFileRoute } from "@tanstack/react-router";
import { ArticleEditor } from "@/components/learner/articles/ArticleEditor";
import { useAppShell } from "@/components/shell/app-shell-context";

export const Route = createFileRoute("/_app/articles/new")({ component: NewArticlePage });

function NewArticlePage() {
  const { backendEnabled } = useAppShell();
  return backendEnabled ? (
    <ArticleEditor />
  ) : (
    <p role="alert">この画面は API に接続しているときだけ使えます</p>
  );
}
