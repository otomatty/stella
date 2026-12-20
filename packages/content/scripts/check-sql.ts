import { buildContentManifest, ENTRY_STAGE_SLUG } from "../src/manifest.js";
import { sqlCourse, sqlProgressionIssues } from "./lib/sql-progression.js";

const { tasks } = buildContentManifest(
  undefined,
  (slug) => slug === ENTRY_STAGE_SLUG || sqlCourse.has(slug),
);
const exercises = tasks.filter((task) => sqlCourse.has(task.stageId));
const problems = exercises.flatMap((task) => task.definition.problems);
const figures = problems.flatMap((problem) => problem.figures ?? []);
const issues = await sqlProgressionIssues(exercises);
if (issues.length) {
  console.error(issues.join("\n"));
  process.exitCode = 1;
}
console.log(
  `SQL実践　${exercises.length}単元、${problems.length}問、図${figures.length}点、指摘${issues.length}件`,
);
