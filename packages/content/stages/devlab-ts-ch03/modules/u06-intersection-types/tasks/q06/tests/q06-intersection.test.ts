import { describe, expect, expectTypeOf, test } from "vitest";
import {
  type EditedPost,
  type Meta,
  type Post,
  type SavedPost,
  editPost,
  savePost,
  saveAndEdit,
} from "../src/q06-intersection";

const created = new Date("2026-12-01T09:00:00Z");
const updated = new Date("2026-12-02T18:30:00Z");

describe("型", () => {
  test("SavedPost は Post と Meta を合わせた型", () => {
    expectTypeOf<SavedPost>().toEqualTypeOf<Post & Meta>();
  });

  test("EditedPost は SavedPost に updatedAt を足した型", () => {
    expectTypeOf<EditedPost>().toEqualTypeOf<SavedPost & { updatedAt: Date }>();
  });
});

describe("savePost", () => {
  test("id と createdAt を足す", () => {
    expect(savePost({ title: "はじめまして", body: "よろしく" }, 1, created)).toEqual({
      title: "はじめまして",
      body: "よろしく",
      id: 1,
      createdAt: created,
    });
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(savePost).parameters.toEqualTypeOf<[Post, number, Date]>();
    expectTypeOf(savePost).returns.toEqualTypeOf<SavedPost>();
  });
});

describe("editPost", () => {
  test("body を書き換え、updatedAt を足す。元は変えない", () => {
    const saved = savePost({ title: "はじめまして", body: "よろしく" }, 1, created);
    expect(editPost(saved, "よろしくお願いします", updated)).toEqual({
      title: "はじめまして",
      body: "よろしくお願いします",
      id: 1,
      createdAt: created,
      updatedAt: updated,
    });
    expect(saved.body).toBe("よろしく");
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(editPost).parameters.toEqualTypeOf<[SavedPost, string, Date]>();
    expectTypeOf(editPost).returns.toEqualTypeOf<EditedPost>();
  });
});

test("saveAndEdit の確認", () => {
  expect(
    saveAndEdit({ title: "空", body: "一" }, { id: 1, createdAt: new Date(0) }, null),
  ).toStrictEqual({ ok: true, value: { id: 1, title: "空", body: "一", createdAt: new Date(0) } });
  expect(
    saveAndEdit(
      Object.freeze({ title: "空", body: "一" }),
      { id: 1, createdAt: new Date(2) },
      { body: " 二 ", at: new Date(2) },
    ),
  ).toStrictEqual({
    ok: true,
    value: { id: 1, title: "空", body: "二", createdAt: new Date(2), updatedAt: new Date(2) },
  });
  expect(
    saveAndEdit(
      { title: "a", body: "b" },
      { id: 1, createdAt: new Date(2) },
      { body: "", at: new Date(1) },
    ),
  ).toStrictEqual({ ok: false, error: "日時" });
  expect(
    saveAndEdit(
      { title: "a", body: "b" },
      { id: 1, createdAt: new Date(0) },
      { body: " ", at: new Date(1) },
    ),
  ).toStrictEqual({ ok: false, error: "本文" });
  expectTypeOf(saveAndEdit).toEqualTypeOf<
    (
      post: Post,
      meta: Meta,
      change: { body: string; at: Date } | null,
    ) => { ok: true; value: SavedPost | EditedPost } | { ok: false; error: string }
  >();
});
