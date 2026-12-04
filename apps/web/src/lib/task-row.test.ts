import { expect, it } from "vitest";
import { taskProblemCountLabel } from "./task-row";
it("問題の完了数と総数を表示し、問題のない課題では表示しない", () => {
  expect(taskProblemCountLabel({ problems_total: 168, problems_passed: 168 })).toBe("168/168 問");
  expect(taskProblemCountLabel({ problems_total: 168, problems_passed: 10 })).toBe("10/168 問");
  expect(taskProblemCountLabel({ problems_total: 1, problems_passed: 0 })).toBe("0/1 問");
  expect(taskProblemCountLabel({})).toBeNull();
});
