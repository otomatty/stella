// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makeGreeter } from "../src/q08-03-make-greeter";
test("問3 makeGreeter", () => {
  expect(makeGreeter("おはよう")("山田")).toBe("おはよう、山田さん");
  expectTypeOf(makeGreeter).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(makeGreeter).returns.toEqualTypeOf<(name: string) => string>();
});

test("同じ名前でもあいさつの種類を保持する", () => {
  const morning = makeGreeter("おはよう");
  const evening = makeGreeter("こんばんは");
  expect(morning("秋")).toBe("おはよう、秋さん");
  expect(evening("夏")).toBe("こんばんは、夏さん");
  expect(morning("夏")).toBe("おはよう、夏さん");
});
