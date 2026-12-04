import { createFileRoute, redirect } from "@tanstack/react-router";

// 保存済みのリンクはホームへ戻す。発見教材の画面は廃止。
export const Route = createFileRoute("/_app/discovery")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true });
  },
});
