import { expect, test } from "vitest";
import { plan } from "../src/q01-week/plan";

test("来週の学習予定を表示する", () => {
  expect(plan(10)).toBe("学習予定は 17 日です");
});
