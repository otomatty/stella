// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Stopwatch } from "../src/q01-07-stopwatch";

test("問7 Stopwatch", () => {
  const w = new Stopwatch();
  for (let i = 0; i < 65; i++) {
    w.tick();
  }
  expect(w.seconds).toBe(65);
  expect(w.text()).toBe("01:05");
  expectTypeOf<Stopwatch["tick"]>().toEqualTypeOf<() => void>();
  expectTypeOf<Stopwatch["text"]>().toEqualTypeOf<() => string>();
});

test("境界と組み合わせ", () => {
  const s = new Stopwatch();
  expect(s.text()).toBe("00:00");
  for (let i = 0; i < 60; i++) {
    s.tick();
  }
  expect(s.text()).toBe("01:00");
});
