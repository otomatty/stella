// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { managerName, managerList } from "../src/q03-15-manager-name";
test("問15 managerName", () => {
  expect(managerName({ manager: { name: "山田" } })).toBe("山田");
  expect(managerName({ manager: null })).toBe("未定");
  expectTypeOf(managerName).parameters.toEqualTypeOf<[{ manager: { name: string } | null }]>();
  expectTypeOf(managerName).returns.toEqualTypeOf<string>();
});

test("managerList の確認", () => {
  expect(
    managerList([{ manager: null }, { manager: { name: "未定" } }, { manager: { name: "空" } }]),
  ).toBe("未定、空");
  expect(managerList([{ manager: null }])).toBe("");
  expect(managerList([])).toBe("");
  expectTypeOf(managerList).toEqualTypeOf<
    (teams: readonly { manager: { name: string } | null }[]) => string
  >();
});
