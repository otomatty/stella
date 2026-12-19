import { describe, expect, expectTypeOf, test } from "vitest";
import {
  createCounter,
  makeIdGenerator,
  makeMultiplier,
  once,
  createBatch,
} from "../src/q08-closures";

describe("createCounter", () => {
  test("増やす、今の値、元に戻す", () => {
    const counter = createCounter(5);
    expect(counter.increment()).toBe(6);
    expect(counter.increment()).toBe(7);
    expect(counter.current()).toBe(7);
    counter.reset();
    expect(counter.current()).toBe(5);
  });

  test("start を省略すると 0 から", () => {
    expect(createCounter().increment()).toBe(1);
  });

  test("カウンターどうしは値を共有しない", () => {
    const a = createCounter();
    const b = createCounter();
    a.increment();
    expect(b.current()).toBe(0);
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(createCounter).parameters.toEqualTypeOf<[number?]>();
    expectTypeOf(createCounter).returns.toEqualTypeOf<{
      increment: () => number;
      reset: () => void;
      current: () => number;
    }>();
  });
});

describe("makeMultiplier", () => {
  test("n 倍する関数を返す", () => {
    const triple = makeMultiplier(3);
    expect(triple(5)).toBe(15);
    expect(makeMultiplier(0.5)(8)).toBe(4);
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(makeMultiplier).parameters.toEqualTypeOf<[number]>();
    expectTypeOf(makeMultiplier).returns.toEqualTypeOf<(x: number) => number>();
  });
});

describe("once", () => {
  test("fn は最初の1回だけ呼ばれる", () => {
    let calls = 0;
    const getValue = once(() => {
      calls++;
      return 42;
    });
    expect(getValue()).toBe(42);
    expect(getValue()).toBe(42);
    expect(calls).toBe(1);
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(once).parameters.toEqualTypeOf<[() => number]>();
    expectTypeOf(once).returns.toEqualTypeOf<() => number>();
  });
});

describe("makeIdGenerator", () => {
  test("呼ぶたびに番号が増える", () => {
    const nextUserId = makeIdGenerator("user");
    expect(nextUserId()).toBe("user-1");
    expect(nextUserId()).toBe("user-2");
    expect(makeIdGenerator("room")()).toBe("room-1");
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(makeIdGenerator).parameters.toEqualTypeOf<[string]>();
    expectTypeOf(makeIdGenerator).returns.toEqualTypeOf<() => string>();
  });
});

test("createBatch の確認", () => {
  expectTypeOf(createBatch).toEqualTypeOf<
    (
      prefix: string,
      factor: number,
      setup: () => number,
    ) => (values: readonly number[]) => { id: string; total: number; processed: number }
  >();
  let calls = 0;
  const a = createBatch("A", 2, () => {
    calls++;
    return 0;
  });
  const b = createBatch("B", -1, () => 3);
  expect(calls).toBe(0);
  expect(a([1, 3])).toStrictEqual({ id: "A-1", total: 8, processed: 2 });
  expect(b([1])).toStrictEqual({ id: "B-1", total: 2, processed: 1 });
  expect(a([])).toStrictEqual({ id: "A-2", total: 0, processed: 2 });
  expect(a([4])).toStrictEqual({ id: "A-3", total: 8, processed: 3 });
  expect(calls).toBe(1);
});
