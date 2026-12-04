import type { GradebookEntry, StageGradebook } from "@stella/shared/cms/types";
import { describe, expect, it } from "vitest";
import { gradebookCsv, gradebookTaskLabel } from "./gradebook";
const entry: GradebookEntry = {
  user_id: "fictional-user",
  display_name: "架空の受講者",
  initials: null,
  email: null,
  enrollment_status: "active",
  due_at: null,
  enrolled_at: "2026-01-01",
  completion: {
    user_id: "fictional-user",
    stage_id: "fictional-stage",
    stage_title: "架空のステージ",
    total_lessons: 1,
    completed_lessons: 1,
    total_quizzes: 0,
    passed_quizzes: 0,
    total_assignments: 19,
    passed_assignments: 12,
    criteria: {
      require_all_lessons: true,
      require_quiz_pass: false,
      require_assignment_pass: true,
      auto_issue_certificate: false,
    },
    met: false,
    has_certificate: false,
    cert_code: null,
  },
};
it("成績台帳は課題の合格数と総数を表示する", () => {
  expect(gradebookTaskLabel(entry)).toBe("12/19");
  expect(gradebookTaskLabel({ completion: null })).toBe("—");
});
describe("成績台帳のCSV", () => {
  it("課題合格・課題総数・達成を連続した列に出す", () => {
    const data: StageGradebook = {
      stage_id: "fictional-stage",
      stage_title: "架空のステージ",
      criteria: {
        require_all_lessons: true,
        require_quiz_pass: false,
        require_assignment_pass: true,
        auto_issue_certificate: false,
      },
      rows: [entry, { ...entry, completion: null }],
    };
    const lines = gradebookCsv(data)
      .split("\r\n")
      .map((line) => line.split(","));
    expect(lines[0].slice(9)).toEqual([
      '"課題合格"',
      '"課題総数"',
      '"達成"',
      '"修了証"',
      '"認定番号"',
    ]);
    expect(lines[1].slice(9, 12)).toEqual(['"12"', '"19"', '"未達成"']);
    expect(lines[2].slice(9, 12)).toEqual(['""', '""', '"未達成"']);
    expect(lines.every((line) => line.length === lines[0].length)).toBe(true);
  });
});
