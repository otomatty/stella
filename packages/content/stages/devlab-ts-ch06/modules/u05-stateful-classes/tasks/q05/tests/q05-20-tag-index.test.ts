// このファイルは書き換えないでください
import source from "../src/q05-20-tag-index.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { TagIndex } from "../src/q05-20-tag-index";

test("問20 TagIndex", () => {
  const index = new TagIndex();
  index.tag("記事1", "TS");
  index.tag("記事2", "TS");
  index.tag("記事1", "React");
  index.tag("記事1", "TS");
  expect(index.itemsWith("TS")).toEqual(["記事1", "記事2"]);
  expect(index.tagsOf("記事1")).toEqual(["TS", "React"]);
  expect(index.tagsOf("記事3")).toEqual([]);
});

test("状態の変化と境界", () => {
  const x = new TagIndex();
  x.tag("A", "赤");
  x.tag("B", "青");
  x.tag("A", "青");
  x.tag("B", "青");
  x.tag("C", "赤");
  expect(x.find(["青", "赤"], [])).toStrictEqual([{ item: "A", labels: ["赤", "青"] }]);
  expect(x.find(["青"], ["赤"])).toStrictEqual([{ item: "B", labels: ["青"] }]);
  x.untag("A", "赤");
  x.untag("C", "赤");
  x.untag("D", "赤");
  const out = x.find([], []);
  expect(out).toStrictEqual([
    { item: "B", labels: ["青"] },
    { item: "A", labels: ["青"] },
  ]);
  out[0]?.labels.pop();
  expect(x.tagsOf("B")).toStrictEqual(["青"]);
  expect(x.find(["青"], ["青"])).toStrictEqual([]);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "TagIndex").privateFields).toBeGreaterThan(0);
});
