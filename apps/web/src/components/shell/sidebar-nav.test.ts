import { describe, expect, it } from "vitest";
import { navForRole } from "./sidebar-nav";

const ids = (role: Parameters<typeof navForRole>[0]) => navForRole(role).map((item) => item.id);

describe("navForRole", () => {
  it("受講者には管理者専用の項目を出さない", () => {
    const items = ids("learner");
    expect(items).not.toContain("users");
    expect(items).not.toContain("groups");
    expect(items).not.toContain("audit");
    expect(items).not.toContain("integrations");
  });

  it("受講者の先頭はホームの「ステージ一覧」で、別ページの項目は出さない", () => {
    expect(navForRole("learner")[0]).toMatchObject({ id: "dash", label: "ステージ一覧" });
    expect(ids("learner")).not.toContain("stages");
    expect(navForRole("admin")[0]).toMatchObject({ id: "dash", label: "ダッシュボード" });
  });

  it("レビュー (人に回した提出・AI の合格の確認) は管理者に出す (#34)", () => {
    expect(ids("admin").slice(0, 3)).toEqual(["dash", "stages", "review-queue"]);
    expect(ids("learner")).not.toContain("review-queue");
  });

  it("グループはユーザーの直後に出す", () => {
    const admin = navForRole("admin");
    const users = admin.findIndex((item) => item.id === "users");
    expect(admin[users]).toMatchObject({ id: "users", label: "ユーザー" });
    expect(admin[users + 1]).toMatchObject({ id: "groups", label: "グループ" });
  });

  it("公開中の所属グループがある受講者にだけ、修了証の前にグループを出す", () => {
    expect(navForRole("learner", false).map((item) => item.id)).not.toContain("learner-groups");
    expect(navForRole("learner", true).slice(-2)).toMatchObject([
      { id: "learner-groups", label: "グループ" },
      { id: "cert" },
    ]);
    expect(navForRole("admin", true)).toEqual(navForRole("admin"));
  });

  it("外部連携は管理者の監査ログの直後に出す", () => {
    expect(ids("admin").slice(-2)).toEqual(["audit", "integrations"]);
  });

  it("Extra の割当はステージの画面にまとめたので、別ナビは出さない", () => {
    for (const role of ["learner", "admin"] as const) {
      expect(ids(role)).not.toContain("stage-grants");
    }
    expect(navForRole("admin").find((item) => item.id === "stages")?.label).toBe("ステージ管理");
  });

  it("廃止した画面はどのロールにも出さない", () => {
    for (const role of ["learner", "admin"] as const) {
      for (const retired of [
        "assignments",
        "records",
        "library",
        "discovery",
        "interview-prep",
        "hall-of-fame",
        "hall-of-fame-admin",
        "orgs",
        "students",
      ]) {
        expect(ids(role) as string[]).not.toContain(retired);
      }
    }
  });
});

it("交換できるステージがあるとき、受講者画面にポイント交換を表示する", () => {
  expect(navForRole("learner").some(({ id }) => id === "exchange")).toBe(false);
  expect(navForRole("learner", false, true)).toContainEqual(
    expect.objectContaining({ id: "exchange", label: "ポイント交換" }),
  );
  expect(navForRole("admin", false, true).some(({ id }) => id === "exchange")).toBe(false);
});

it("特訓の記録がある受講者には現在の教材の次に特訓を表示する", () => {
  expect(ids("learner")).not.toContain("training");
  expect(navForRole("learner", true, true, true).slice(1, 3)).toMatchObject([
    { id: "lesson" },
    { id: "training", label: "特訓" },
  ]);
  expect(navForRole("admin", true, true, true)).toEqual(navForRole("admin"));
  expect(navForRole("learner", true, true, true).map((item) => item.id)).not.toContain(
    "daily-review",
  );
});

it("本を使える受講者にだけ特訓の直後に本を表示する", () => {
  expect(navForRole("learner", false, false, true, false).map(({ id }) => id)).not.toContain(
    "books",
  );
  expect(navForRole("learner", false, false, true, true).slice(2, 4)).toMatchObject([
    { id: "training" },
    { id: "books", label: "本" },
  ]);
  expect(navForRole("admin", false, false, false, true)).toEqual(navForRole("admin"));
});
