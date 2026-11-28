import { beforeEach, describe, expect, it, vi } from "vitest";

const apiFetch = vi.fn();
vi.mock("./api-client", () => ({
  apiFetch: (...args: unknown[]) => apiFetch(...args),
}));

const { deleteUser, getAdminUserActivityHours, getAdminUserDetail, listUserOverview } =
  await import("./admin-users-api");

beforeEach(() => apiFetch.mockReset());

describe("deleteUser", () => {
  it("POST /api/admin/users/delete に userId と confirmEmail を送り、deleted を返す", async () => {
    apiFetch.mockResolvedValueOnce({
      ok: true,
      deleted: { submissions: 2 },
    });

    await expect(deleteUser("user-1", "Learner@Example.com")).resolves.toEqual({
      submissions: 2,
    });
    expect(apiFetch).toHaveBeenCalledWith("/api/admin/users/delete", {
      method: "POST",
      body: { userId: "user-1", confirmEmail: "Learner@Example.com" },
    });
  });
});

describe("ユーザーの学習状況", () => {
  it("両方の一覧を同じグループで絞り、ユーザー ID で結合する", async () => {
    const signal = new AbortController().signal;
    apiFetch
      .mockResolvedValueOnce({
        rows: [
          { id: "one", display_name: "一人目", email: "one@example.test" },
          { id: "two", display_name: "二人目", disabled: true },
        ],
      })
      .mockResolvedValueOnce({
        rows: [
          { user_id: "two", status: { kind: "stumble" } },
          { user_id: "one", status: { kind: "ok" } },
        ],
      });

    await expect(listUserOverview("a&b", signal)).resolves.toEqual([
      {
        id: "one",
        display_name: "一人目",
        email: "one@example.test",
        disabled: false,
        user_id: "one",
        status: { kind: "ok" },
      },
      {
        id: "two",
        display_name: "二人目",
        disabled: true,
        user_id: "two",
        status: { kind: "stumble" },
      },
    ]);
    expect(apiFetch).toHaveBeenNthCalledWith(1, "/api/admin/users?groupId=a%26b", { signal });
    expect(apiFetch).toHaveBeenNthCalledWith(2, "/api/admin/users/overview?groupId=a%26b", {
      signal,
    });
  });

  it("ユーザー ID をパスの要素にして詳細と指定期間の学習時間帯を取得する", async () => {
    const signal = new AbortController().signal;
    const detail = { current_stage: null };
    const hours = { weeks: 26, cells: [] };
    apiFetch.mockResolvedValueOnce(detail).mockResolvedValueOnce(hours);

    await expect(getAdminUserDetail("a/b", signal)).resolves.toBe(detail);
    await expect(getAdminUserActivityHours("a/b", 26, signal)).resolves.toBe(hours);
    expect(apiFetch).toHaveBeenNthCalledWith(1, "/api/admin/users/a%2Fb", { signal });
    expect(apiFetch).toHaveBeenNthCalledWith(2, "/api/admin/users/a%2Fb/activity-hours?weeks=26", {
      signal,
    });
  });
});
