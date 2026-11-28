import { describe, expect, it, vi } from "vitest";
import { linksForRole } from "./NotFoundScreen";

describe("linksForRole", () => {
  it("sends learners to the skill tree, current lesson and certificates", () => {
    const setPage = vi.fn();
    const labels = linksForRole("learner", setPage).map((link) => link.label);
    expect(labels).toEqual(["ステージ一覧", "現在の教材", "修了証"]);
  });

  it("offers the users page to administrators", () => {
    const labels = linksForRole("admin", vi.fn()).map((link) => link.label);
    expect(labels).toContain("ユーザー");
  });

  it("does not offer the retired interview-prep page to any role", () => {
    const setPage = vi.fn();
    for (const role of ["learner", "admin"] as const) {
      const labels = linksForRole(role, setPage).map((link) => link.label);
      expect(labels).not.toContain("面談対策");
    }
  });
});
