// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import {
  postTitle,
  type Post,
  type Identified,
  type Timestamped,
  latestTitle,
} from "../src/q06-16-post-title";
test("問16 postTitle", () => {
  expectTypeOf<Post>().toEqualTypeOf<Identified & Timestamped & { title: string }>();
  expect(
    postTitle({ id: 1, createdAt: new Date("2026-12-01T09:00:00Z"), title: "はじめまして" }),
  ).toBe("#1 はじめまして");
  expectTypeOf(postTitle).parameters.toEqualTypeOf<[Post]>();
  expectTypeOf(postTitle).returns.toEqualTypeOf<string>();
});

test("latestTitle の確認", () => {
  expect(
    latestTitle([
      { id: 1, title: "古", createdAt: new Date(0) },
      { id: 2, title: "新", createdAt: new Date(10) },
      { id: 3, title: "同", createdAt: new Date(10) },
    ]),
  ).toBe("#2 新");
  expect(latestTitle([])).toBe(null);
  expect(
    latestTitle(
      Object.freeze([
        { id: 4, title: "前", createdAt: new Date(-1) },
        { id: 5, title: "後", createdAt: new Date(-2) },
      ]),
    ),
  ).toBe("#4 前");
  expectTypeOf(latestTitle).toEqualTypeOf<(posts: readonly Post[]) => string | null>();
});
