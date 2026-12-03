import { globSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  isCalendarDate,
  object,
  readFrontMatterField,
  readSourceRegistry,
} from "./source-references.js";

export const EXAM_BLUEPRINT_PATH = "exams/claude-developer-foundations/blueprint.json";
const STAGE_ROLES = ["foundations", "practice", "mock"] as const;

export interface ExamItem {
  id: string;
  titleEn: string;
  titleJa: string;
  summaryJa: string;
  mockTarget: number;
  topics: string[];
  problems: string[];
}

export interface ExamDomain {
  id: string;
  titleEn: string;
  titleJa: string;
  weight: number;
  items: ExamItem[];
}

export interface ExamBlueprint {
  schemaVersion: 1;
  exam: string;
  guideVersion: string;
  effectiveFrom: string;
  sourceRefs: string[];
  stages: Record<(typeof STAGE_ROLES)[number], string>;
  targets: {
    practicePerItem: number;
    drillPerItem: number;
    mockMinPerItem: number;
    mockTotal: number;
  };
  domains: ExamDomain[];
}

function text(value: unknown, at: string): string {
  if (typeof value !== "string" || !value.trim())
    throw new Error(`${at} に空でない文字列を指定してください`);
  return value;
}

function array(value: unknown, at: string): unknown[] {
  if (!Array.isArray(value)) throw new Error(`${at} に配列を指定してください`);
  return value;
}

function strings(value: unknown, at: string): string[] {
  return array(value, at).map((entry, index) => text(entry, `${at}[${index}]`));
}

function positiveInteger(value: unknown, at: string): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 1)
    throw new Error(`${at} に正の整数を指定してください`);
  return value;
}

function parseDomain(raw: unknown, index: number, seen: Set<string>, mockMin: number): ExamDomain {
  const at = `domains[${index}]`;
  const domain = object(raw, at);
  const id = text(domain.id, `${at}.id`);
  if (!/^D[1-8]$/.test(id)) throw new Error(`${at}.id は D1〜D8 にしてください`);
  if (seen.has(id)) throw new Error(`分野 ID ${id} が重複しています`);
  seen.add(id);

  const rawItems = array(domain.items, `${id}.items`);
  if (rawItems.length < 1 || rawItems.length > 9)
    throw new Error(`${id}.items に 1〜9 件の項目を指定してください`);
  const items = rawItems.map((entry, itemIndex): ExamItem => {
    const itemId = `${id}.${itemIndex + 1}`;
    const item = object(entry, itemId);
    if (item.id !== itemId)
      throw new Error(`${id} の項目 ID は分野内で 1 から連番にしてください (${itemId} が必要です)`);
    const mockTarget = positiveInteger(item.mockTarget, `${itemId}.mockTarget`);
    if (mockTarget < mockMin)
      throw new Error(
        `${itemId}.mockTarget は targets.mockMinPerItem (${mockMin}) 以上にしてください`,
      );
    return {
      id: itemId,
      titleEn: text(item.titleEn, `${itemId}.titleEn`),
      titleJa: text(item.titleJa, `${itemId}.titleJa`),
      summaryJa: text(item.summaryJa, `${itemId}.summaryJa`),
      mockTarget,
      topics: strings(item.topics, `${itemId}.topics`),
      problems: strings(item.problems, `${itemId}.problems`),
    };
  });
  return {
    id,
    titleEn: text(domain.titleEn, `${id}.titleEn`),
    titleJa: text(domain.titleJa, `${id}.titleJa`),
    weight: positiveInteger(domain.weight, `${id}.weight`),
    items,
  };
}

/** JSON の形と集計の整合性を検証する。教材への参照は読み込み時に検証する。 */
export function parseExamBlueprint(raw: unknown): ExamBlueprint {
  const blueprint = object(raw, "blueprint.json");
  if (blueprint.schemaVersion !== 1) throw new Error("schemaVersion は 1 にしてください");
  if (!isCalendarDate(blueprint.effectiveFrom))
    throw new Error("effectiveFrom に YYYY-MM-DD の日付を指定してください");

  const rawStages = object(blueprint.stages, "stages");
  const stages = {
    foundations: text(rawStages.foundations, "stages.foundations"),
    practice: text(rawStages.practice, "stages.practice"),
    mock: text(rawStages.mock, "stages.mock"),
  };
  for (const role of STAGE_ROLES) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(stages[role]))
      throw new Error(`stages.${role} にステージの slug を指定してください`);
  }
  if (new Set(Object.values(stages)).size !== STAGE_ROLES.length)
    throw new Error("stages に指定したステージの slug が重複しています");

  const rawTargets = object(blueprint.targets, "targets");
  const targets = {
    practicePerItem: positiveInteger(rawTargets.practicePerItem, "targets.practicePerItem"),
    drillPerItem: positiveInteger(rawTargets.drillPerItem, "targets.drillPerItem"),
    mockMinPerItem: positiveInteger(rawTargets.mockMinPerItem, "targets.mockMinPerItem"),
    mockTotal: positiveInteger(rawTargets.mockTotal, "targets.mockTotal"),
  };
  const seen = new Set<string>();
  const domains = array(blueprint.domains, "domains").map((domain, index) =>
    parseDomain(domain, index, seen, targets.mockMinPerItem),
  );
  if (seen.size !== 8) throw new Error("domains に D1〜D8 をすべて指定してください");
  if (domains.reduce((total, domain) => total + domain.weight, 0) !== 100)
    throw new Error("分野の weight の合計は 100 にしてください");
  const items = domains.flatMap((domain) => domain.items);
  if (items.reduce((total, item) => total + item.mockTarget, 0) !== targets.mockTotal)
    throw new Error(
      `mockTarget の合計は targets.mockTotal (${targets.mockTotal}) に合わせてください`,
    );

  return {
    schemaVersion: 1,
    exam: text(blueprint.exam, "exam"),
    guideVersion: text(blueprint.guideVersion, "guideVersion"),
    effectiveFrom: blueprint.effectiveFrom,
    sourceRefs: strings(blueprint.sourceRefs, "sourceRefs"),
    stages,
    targets,
    domains,
  };
}

export function readExamBlueprint(contentRoot: string): ExamBlueprint {
  const path = join(contentRoot, EXAM_BLUEPRINT_PATH);
  const blueprint = parseExamBlueprint(JSON.parse(readFileSync(path, "utf8")));
  const registry = readSourceRegistry(contentRoot);
  for (const ref of blueprint.sourceRefs) {
    if (!registry.has(ref)) throw new Error(`sources/registry.json に ${ref} がありません`);
  }
  const stagesRoot = join(contentRoot, "stages");
  for (const role of STAGE_ROLES) {
    const slug = blueprint.stages[role];
    if (!statSync(join(stagesRoot, slug), { throwIfNoEntry: false })?.isDirectory())
      throw new Error(`stages.${role} が指す stages/${slug} がありません`);
  }

  const items = blueprint.domains.flatMap((domain) => domain.items);
  if (items.some((item) => item.topics.length > 0)) {
    const foundations = join(stagesRoot, blueprint.stages.foundations);
    const topicIds = new Set(
      globSync("modules/**/slides.md", { cwd: foundations }).map((file) =>
        readFrontMatterField(readFileSync(join(foundations, file), "utf8"), "id")?.replace(
          /^(['"])(.*)\1$/,
          "$2",
        ),
      ),
    );
    for (const item of items) {
      for (const topic of item.topics) {
        if (!topicIds.has(topic))
          throw new Error(`${item.id}.topics の ${topic} が基礎ステージの slides.md にありません`);
      }
    }
  }
  if (items.some((item) => item.problems.length > 0)) {
    const problemIds = new Set<string>();
    for (const file of globSync("**/tasks/*/task.json", {
      cwd: stagesRoot,
      exclude: ["**/node_modules", "**/.git"],
    })) {
      const task = object(JSON.parse(readFileSync(join(stagesRoot, file), "utf8")), file);
      const taskId = text(task.id, `${file}.id`);
      for (const entry of array(task.problems ?? [], `${file}.problems`)) {
        const problem = object(entry, `${file}.problems`);
        problemIds.add(`${taskId}#${text(problem.id, `${file}.problems にある問題の ID`)}`);
      }
    }
    for (const item of items) {
      for (const problem of item.problems) {
        if (!problemIds.has(problem))
          throw new Error(
            `${item.id}.problems の問題 ${problem} が stages の task.json にありません`,
          );
      }
    }
  }
  return blueprint;
}
