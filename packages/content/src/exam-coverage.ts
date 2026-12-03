import { globSync, readFileSync } from "node:fs";
import { dirname, join, sep } from "node:path";

import { EXAM_BLUEPRINT_PATH, type ExamBlueprint } from "./exam-blueprint.js";
import {
  type KnowledgeQuestion,
  maskFencedCode,
  parseKnowledgeQuestions,
} from "./parse-knowledge.js";

const SECTIONS = ["foundations", "practice", "drill", "mock", "other"] as const;
type Section = (typeof SECTIONS)[number];
const SECTION_TITLES: Record<Section, string> = {
  foundations: "基礎",
  practice: "一問一答",
  drill: "予備演習",
  mock: "模試",
  other: "その他",
};

interface ExamIssue {
  severity: "error" | "warning";
  message: string;
}

interface ExamDiagnostic extends ExamIssue {
  file: string;
  question?: string;
}

interface ItemCount {
  total: number;
  examStyle: number;
}

interface ExamCoverage {
  items: Map<string, Record<Section, ItemCount>>;
  untagged: Record<Section, number>;
  diagnostics: ExamDiagnostic[];
}

function prose(markdown: string): string {
  return maskFencedCode(markdown).replace(/(?<!`)(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/g, " ");
}

/** 記号が選択肢を指す文脈を探す。表示順は受講者ごとに変わる。 */
function citesOptionLetter(text: string, letters: string[]): boolean {
  const letter = `(?<![A-Za-z0-9_])[${letters.join("")}](?![A-Za-z0-9_])`;
  const marked = `(?:[「『（(]${letter}[」』）)]|\\*\\*${letter}\\*\\*|${letter})`;
  const pattern = new RegExp(
    [
      `${marked}\\s*(?:と|・|、|,|/|／|や|か|または|および|及び|and|or)\\s*${marked}`,
      `(?:選択肢|解答|正解|誤答|回答|案|[Oo]ption)\\s*(?:[:：はがの]\\s*)?${marked}`,
      `${marked}\\s*(?:の\\s*(?:選択肢|解答|回答|案)|案|を\\s*(?:選|採用|除外)|では|なら|[がはも]|[:：.)）])`,
    ].join("|"),
  );
  return pattern.test(prose(text));
}

function requestedChoiceCount(text: string): number {
  const normalized = prose(text).normalize("NFKC");
  const count =
    /([0-9]+|[一二三四])\s*(?:つ|個|件|項目)(?:の選択肢)?\s*(?:を\s*)?(?:選|挙げ)/.exec(
      normalized,
    )?.[1] ?? /\(\s*([0-9]+|[一二三四])\s*(?:つ|個|件|項目)\s*\)/.exec(normalized)?.[1];
  if (!count) return 0;
  const kanji = "一二三四".indexOf(count);
  return kanji >= 0 ? kanji + 1 : Number(count);
}

function sentenceCount(text: string): number {
  return prose(text)
    .split(/[。！？!?]+|\.(?=\s|$)/)
    .filter((part) => part.trim()).length;
}

export function checkExamStyle({ exam, letters, seed }: KnowledgeQuestion): ExamIssue[] {
  if (!exam) return [];
  const { kind, prompt, body, options, explanation } = seed;
  const issues: ExamIssue[] = [];
  const addError = (message: string) => issues.push({ severity: "error", message });

  if (options.length !== 4) addError(`選択肢を 4 つにしてください (現在 ${options.length} つ)`);
  if (kind === "multiple") {
    const correctCount = options.filter((option) => option.isCorrect).length;
    if (requestedChoiceCount(`${prompt}\n${body}`) !== correctCount)
      addError(`問題文に「${correctCount} つ選んでください」のように選ぶ数を書いてください`);
  } else if (kind !== "single") {
    addError("出題形式を kind: single または kind: multiple にしてください");
  }
  if ([prompt, body, explanation].some((part) => citesOptionLetter(part, letters))) {
    addError(
      "選択肢は表示のたびに並び替わるので、問題文や解説では記号で指さず本文を引いてください",
    );
  }

  const visibleExplanation = maskFencedCode(explanation);
  const explanationRows = [...visibleExplanation.matchAll(/^- 「([^」\n]*)」[:：][ \t]*(.*)$/gm)];
  const mechanism = visibleExplanation.slice(0, explanationRows[0]?.index);
  const mechanismSentences = sentenceCount(mechanism.trim().split(/\n[ \t]*\n/)[0]);
  if (mechanismSentences < 2 || mechanismSentences > 3)
    addError("解説の冒頭に正解の仕組みを 2〜3 文で書いてください");

  const optionsWithoutTicks = options.map(({ label, isCorrect }, index) => ({
    label: label.replaceAll("`", ""),
    isCorrect,
    letter: letters[index],
    explained: 0,
  }));
  const distractors = optionsWithoutTicks.filter((option) => !option.isCorrect);
  for (const [, rawQuote, reason] of explanationRows) {
    const quote = rawQuote.replaceAll("`", "").trim();
    const matches = quote ? distractors.filter((option) => option.label.includes(quote)) : [];
    if (matches.length > 1) {
      addError(`「${rawQuote}」は複数の誤答に当てはまります。1 つに絞れる本文を引いてください`);
    } else if (matches.length === 1) {
      matches[0].explained++;
      const sentences = sentenceCount(reason);
      if (sentences < 1 || sentences > 2)
        addError(`「${rawQuote}」が紛らわしい理由と合わない理由を 1〜2 文で書いてください`);
    } else if (!quote || !optionsWithoutTicks.some((option) => option.label.includes(quote))) {
      addError(`「${rawQuote}」が選択肢の本文と一致しません。選択肢から本文を引いてください`);
    }
  }
  for (const { label, letter, explained } of distractors) {
    if (explained === 0) addError(`誤答『${letter}. ${label}』を説明する行がありません`);
    if (explained > 1) addError(`誤答『${letter}. ${label}』を説明する行が重複しています`);
  }

  const lastParagraph =
    visibleExplanation
      .trim()
      .split(/\n[ \t]*\n/)
      .at(-1) ?? "";
  const citedIds = new Set(lastParagraph.match(/(?<![A-Za-z0-9_])D[1-8]\.\d+(?![A-Za-z0-9_])/g));
  for (const id of exam) {
    if (!citedIds.has(id)) addError(`解説の最後の段落に ${id} を書いてください`);
  }
  if (
    /^[-*+]\s/m.test(lastParagraph) ||
    !/復習[:：][\s\S]*?(?<![\w-])\d+-\d+-\d+(?![\w-])/.test(lastParagraph)
  ) {
    addError("解説の最後の段落に「復習: 2-4-5」のように復習先のトピック ID を書いてください");
  }
  return issues;
}

function sectionOf(role: keyof ExamBlueprint["stages"], file: string): Section {
  if (role !== "mock") return role;
  const lesson = dirname(file).split(sep).at(-1);
  if (lesson === "l1-domain-drills") return "drill";
  if (lesson === "l1-mock-exam") return "mock";
  return "other";
}

export function collectExamCoverage(stagesRoot: string, blueprint: ExamBlueprint): ExamCoverage {
  const untagged = { foundations: 0, practice: 0, drill: 0, mock: 0, other: 0 };
  const blueprintItems = blueprint.domains.flatMap((domain) => domain.items);
  const items = new Map<string, Record<Section, ItemCount>>(
    blueprintItems.map(({ id }) => [
      id,
      {
        foundations: { total: 0, examStyle: 0 },
        practice: { total: 0, examStyle: 0 },
        drill: { total: 0, examStyle: 0 },
        mock: { total: 0, examStyle: 0 },
        other: { total: 0, examStyle: 0 },
      },
    ]),
  );
  const diagnostics: ExamDiagnostic[] = [];
  for (const role of ["foundations", "practice", "mock"] as const) {
    const slug = blueprint.stages[role];
    const stageRoot = join(stagesRoot, slug);
    const files = globSync("**/knowledge.md", {
      cwd: stageRoot,
      exclude: ["**/node_modules", "**/.git"],
    }).sort();
    for (const file of files) {
      const section = sectionOf(role, file);
      const path = `stages/${slug}/${file.split(sep).join("/")}`;
      let questions: KnowledgeQuestion[];
      try {
        questions = parseKnowledgeQuestions(readFileSync(join(stageRoot, file), "utf8"));
      } catch (error) {
        diagnostics.push({ file: path, severity: "error", message: String(error) });
        continue;
      }
      for (const question of questions) {
        if (!question.exam) {
          untagged[section]++;
          if (section === "practice" || section === "drill" || section === "mock") {
            diagnostics.push({
              file: path,
              question: question.question,
              severity: "error",
              message: `${SECTION_TITLES[section]}の設問に exam: の注記がありません`,
            });
          }
          continue;
        }
        const issues = checkExamStyle(question);
        for (const id of question.exam) {
          const count = items.get(id)?.[section];
          if (!count) {
            diagnostics.push({
              file: path,
              question: question.question,
              severity: "error",
              message: `exam の項目 ID ${id} が blueprint.json にありません`,
            });
            continue;
          }
          count.total++;
          if (issues.length === 0) count.examStyle++;
        }
        for (const issue of issues)
          diagnostics.push({ file: path, question: question.question, ...issue });
      }
    }
  }
  const { practicePerItem, drillPerItem, mockTotal } = blueprint.targets;
  const addTargetError = (label: string, count: number, target: number, countLabel = "設問数") => {
    diagnostics.push({
      file: EXAM_BLUEPRINT_PATH,
      severity: "error",
      message: `${label}は${countLabel}の目標を満たしていません (${count} / ${target})`,
    });
  };

  let mockCount = 0;
  for (const { id, mockTarget, problems } of blueprintItems) {
    const counts = items.get(id);
    if (!counts) throw new Error(`集計に ${id} がありません`);
    if (counts.practice.total < practicePerItem)
      addTargetError(`${id} 一問一答`, counts.practice.total, practicePerItem);
    if (counts.drill.total < drillPerItem)
      addTargetError(`${id} 予備演習`, counts.drill.total, drillPerItem);
    if (counts.mock.total !== mockTarget)
      addTargetError(`${id} 模試`, counts.mock.total, mockTarget);
    if (counts.foundations.examStyle < 1)
      addTargetError(`${id} 基礎（本番の型）`, counts.foundations.examStyle, 1);
    if (problems.length === 0)
      addTargetError(`${id} 対応するコード問題`, problems.length, 1, "問題数");
    mockCount += counts.mock.total;
  }
  if (mockCount !== mockTotal) addTargetError("模試の合計", mockCount, mockTotal);

  return { items, untagged, diagnostics };
}

function againstTarget(total: number, target: number): string {
  return `${total < target ? "⚠ " : ""}${total} / ${target}`;
}

export function formatExamReport(blueprint: ExamBlueprint, coverage: ExamCoverage): string {
  const { practicePerItem, drillPerItem, mockTotal } = blueprint.targets;
  const rows = [
    `| 項目 | 配点 | トピック | 問題 | 基礎 | 一問一答 (目標 ${practicePerItem}) | 予備演習 (目標 ${drillPerItem}) | 模試 (目標) | 本番の型 |`,
    "|---|---|---|---|---|---|---|---|---|",
  ];
  const domainRows = ["| 分野 | 模試 / 目標 |", "|---|---|"];
  let mockCount = 0;
  for (const domain of blueprint.domains) {
    let domainCount = 0;
    let domainTarget = 0;
    for (const item of domain.items) {
      const counts = coverage.items.get(item.id);
      if (!counts) throw new Error(`集計に ${item.id} がありません`);
      const total = SECTIONS.reduce((sum, section) => sum + counts[section].total, 0);
      const examStyle = SECTIONS.reduce((sum, section) => sum + counts[section].examStyle, 0);
      rows.push(
        `| ${[
          `${item.id} ${item.titleJa}`,
          `${domain.id} ${domain.weight}%`,
          item.topics.length,
          item.problems.length,
          counts.foundations.total,
          againstTarget(counts.practice.total, practicePerItem),
          againstTarget(counts.drill.total, drillPerItem),
          againstTarget(counts.mock.total, item.mockTarget),
          `${examStyle} / ${total}`,
        ].join(" | ")} |`,
      );
      domainCount += counts.mock.total;
      domainTarget += item.mockTarget;
    }
    domainRows.push(
      `| ${domain.id} ${domain.titleJa} | ${againstTarget(domainCount, domainTarget)} |`,
    );
    mockCount += domainCount;
  }
  domainRows.push(`| 合計 | ${againstTarget(mockCount, mockTotal)} |`);
  return [
    ...rows,
    "",
    "## 注記の無い設問",
    "",
    ...SECTIONS.map((section) => `- ${SECTION_TITLES[section]} ${coverage.untagged[section]} 問`),
    "",
    "## 分野ごとの模試",
    "",
    ...domainRows,
    "",
  ].join("\n");
}
