import { buildContentManifest, ENTRY_STAGE_SLUG } from "../src/manifest.js";
import { chapterPractice, courseProgressionIssues } from "./lib/devlab-progression.js";

const { tasks } = buildContentManifest(
  undefined,
  (slug) => slug === ENTRY_STAGE_SLUG || /^devlab-ts-ch\d{2}$/.test(slug),
);
const exercises = chapterPractice(tasks);
const issues = courseProgressionIssues(exercises);
if (issues.length) {
  console.error(issues.join("\n"));
  process.exitCode = 1;
}
console.log(
  `開発ラボG　${exercises.length}課題、${exercises.reduce((sum, task) => sum + task.problems.length, 0)}問、指摘${issues.length}件`,
);
