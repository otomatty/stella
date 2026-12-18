import { describe, expect, it } from "vitest";
import {
  removableMemberIds,
  selectAllState,
  summarizeNames,
  toggleSelectAll,
} from "./group-member-selection";

const ids = (count: number) => Array.from({ length: count }, (_, i) => `u${i}`);

describe("removableMemberIds", () => {
  it("空なら空", () => {
    expect(removableMemberIds([])).toEqual([]);
  });
  it("管理者を除いて順に返す", () => {
    expect(
      removableMemberIds([
        { id: "a", role: "student" },
        { id: "b", role: "admin" },
        { id: "c", role: "student" },
      ]),
    ).toEqual(["a", "c"]);
  });
  it("管理者だけなら空", () => {
    expect(removableMemberIds([{ id: "a", role: "admin" }])).toEqual([]);
  });
});

describe("toggleSelectAll", () => {
  it("空なら空", () => {
    expect(toggleSelectAll([], [])).toEqual([]);
  });
  it("未選択なら全員を選ぶ", () => {
    expect(toggleSelectAll([], ["a", "b"])).toEqual(["a", "b"]);
  });
  it("一部選択なら全員を選ぶ", () => {
    expect(toggleSelectAll(["a"], ["a", "b"])).toEqual(["a", "b"]);
  });
  it("全員選択済みなら解除する", () => {
    expect(toggleSelectAll(["a", "b"], ["a", "b"])).toEqual([]);
  });
  it("101 人以上なら先頭 100 人まで", () => {
    const all = ids(150);
    const first = toggleSelectAll([], all);
    expect(first).toEqual(all.slice(0, 100));
    expect(toggleSelectAll(first, all)).toEqual([]);
  });
});

describe("selectAllState", () => {
  it("空は none", () => {
    expect(selectAllState([], [])).toBe("none");
  });
  it("一部は some", () => {
    expect(selectAllState(["a"], ["a", "b"])).toBe("some");
  });
  it("全員は all", () => {
    expect(selectAllState(["b", "a"], ["a", "b"])).toBe("all");
  });
  it("外せる人以外の選択は数えない", () => {
    expect(selectAllState(["x"], ["a"])).toBe("none");
  });
});

describe("summarizeNames", () => {
  it("5 人以下はそのまま", () => {
    expect(summarizeNames(["a", "b"])).toEqual({ shown: ["a", "b"], rest: 0 });
  });
  it("超えた分は rest", () => {
    expect(summarizeNames(ids(8))).toEqual({ shown: ids(5), rest: 3 });
  });
});
