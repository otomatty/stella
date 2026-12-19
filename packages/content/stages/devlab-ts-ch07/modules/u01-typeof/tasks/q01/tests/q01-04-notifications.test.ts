// このファイルは書き換えないでください
import source from "../src/q01-04-notifications.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Notifications } from "../src/q01-04-notifications";
test("問4 Notifications", () => {
  expectTypeOf<Notifications>().toEqualTypeOf<{ email: boolean; push: boolean }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsNotifications = typeOperators(source, "Notifications");
  expect(tagsNotifications, "Notifications").toContain("typeof SETTINGS");
  expect(tagsNotifications, "Notifications").toContain("[]");
});
