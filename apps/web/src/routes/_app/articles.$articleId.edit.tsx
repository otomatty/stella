import { createFileRoute } from "@tanstack/react-router";
import { ArticleEditor } from "@/components/learner/articles/ArticleEditor";
import { useAppShell } from "@/components/shell/app-shell-context";

export const Route = createFileRoute("/_app/articles/$articleId/edit")({
  component: EditArticlePage,
});

function EditArticlePage() {
  const { articleId } = Route.useParams();
  const { backendEnabled } = useAppShell();
  return backendEnabled ? (
    <ArticleEditor key={articleId} articleId={articleId} />
  ) : (
    <p role="alert">この画面は API に接続しているときだけ使えます</p>
  );
}
