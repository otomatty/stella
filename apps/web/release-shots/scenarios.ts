import type { Locator, Page } from "playwright/test";

interface WebShot {
  description: string;
  profile: "seed-learner" | "seed-learner2" | "seed-admin";
  path: string;
  ready: (page: Page) => Promise<void>;
  target?: (page: Page) => Locator;
  highlight?: (page: Page) => Locator;
}

const lessonScreen = (page: Page) => page.getByTestId("lesson-screen");

// dev-env-basics の U01「VS Code と STELLA 拡張の準備」のシード行 (e2e/lesson.spec.ts と同じ)。
const stageId = "77e54045-9e80-530d-8952-7aa6a7ba5938";
const lessonId = "f42fd8bc-8d2d-5d71-bfb0-a0c04743ee4c";

export const webShots = {
  "learner-home": {
    description: "受講者のホームに表示されるステージ一覧と学習ガイド",
    profile: "seed-learner",
    path: "/",
    async ready(page) {
      await page.getByRole("region", { name: "あなたの状況" }).waitFor();
      await page.getByRole("complementary", { name: "次にやること" }).waitFor();
      await page.getByRole("button", { name: "全体を表示" }).waitFor();
      await page.getByTestId("tree-star-dev-env-basics").waitFor();
    },
  },
  "lesson-steps": {
    description: "「STELLAの使い方」のレッスン「VS Code と STELLA 拡張の準備」",
    profile: "seed-learner",
    path: `/stages/${stageId}/lessons/${lessonId}`,
    async ready(page) {
      const lesson = lessonScreen(page);
      await lesson
        .getByRole("heading", { name: "VS Code と STELLA 拡張の準備", exact: true })
        .waitFor();
      await lesson.getByTestId("lesson-doc").getByText("STELLA 拡張を入れる").waitFor();
    },
  },
} satisfies Record<string, WebShot>;

export function getWebShot(name: string): WebShot {
  if (!Object.hasOwn(webShots, name)) throw new Error(`未登録の Web 撮影場面: ${name}`);
  return webShots[name as keyof typeof webShots];
}
