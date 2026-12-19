// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { maskPhone, contactLabel } from "../src/q05-15-mask-phone";
test("問15 maskPhone", () => {
  expect(maskPhone("090-1234-5678")).toBe("090-****-5678");
  expect(maskPhone("080-0000-1111")).toBe("080-****-1111");
  expectTypeOf(maskPhone).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(maskPhone).returns.toEqualTypeOf<string>();
});

test("他の桁が0でも先頭と末尾を残す", () => {
  expect(maskPhone("080-0000-0099")).toBe("080-****-0099");
  expect(maskPhone("070-9999-0000")).toBe("070-****-0000");
});

test("contactLabel の確認", () => {
  expect(contactLabel(" 森 ", " 080-0123-5555 ")).toBe("森（080-****-5555）");
  expect(contactLabel(" ", "090-1111-2222")).toBe("匿名（090-****-2222）");
  expect(contactLabel("A B", "070-0000-5555")).toBe("A B（070-****-5555）");
  expectTypeOf(contactLabel).toEqualTypeOf<(name: string, phone: string) => string>();
});
