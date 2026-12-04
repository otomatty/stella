import { readFrontMatterField } from "./source-references.js";
import type { QuizQuestionSeed } from "./types.js";

export function readKnowledgeMetadata(source: string): {
  title?: string;
  durationMinutes?: number;
} {
  const title = readFrontMatterField(source, "title")
    ?.replace(/^(['"])(.*)\1$/, "$2")
    .trim();
  if (title === "") throw new Error("knowledge.md の title にクイズの表示名を指定してください");
  const minutes = readFrontMatterField(source, "durationMinutes");
  if (minutes === undefined) return { title };
  if (!/^[1-9]\d*$/.test(minutes) || !Number.isSafeInteger(Number(minutes)))
    throw new Error("knowledge.md の durationMinutes は正の整数で指定してください");
  return { title, durationMinutes: Number(minutes) };
}

/** 区切りを探すときだけフェンス内を空白に置き換え、元の本文と位置をそろえる。 */
export function maskFencedCode(source: string): string {
  let fence: string | undefined;
  return source
    .split("\n")
    .map((line) => {
      const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
      const run = marker?.[1] ?? "";
      if (!fence) {
        if (!marker || (run[0] === "`" && marker[2].includes("`"))) return line;
        fence = run;
      } else if (
        marker &&
        run[0] === fence[0] &&
        run.length >= fence.length &&
        /^[ \t]*$/.test(marker[2])
      ) {
        fence = undefined;
      }
      return " ".repeat(line.length);
    })
    .join("\n");
}

/** knowledge.md: 各設問に種別とスキルを明示する。旧 practice.md の parser は変えない。 */
export function parseKnowledge(source: string): QuizQuestionSeed[] {
  return parseKnowledgeQuestions(source).map(({ seed }) => seed);
}

export interface KnowledgeQuestion {
  question: string;
  exam: string[] | undefined;
  letters: string[];
  seed: QuizQuestionSeed;
}

/** 執筆時の検査で使う注記と選択肢の記号を、配信用のデータと分けて返す。 */
export function parseKnowledgeQuestions(source: string): KnowledgeQuestion[] {
  const blocks = source.replace(/\r\n/g, "\n").split(/^### /m).slice(1);
  if (blocks.length === 0) throw new Error("knowledge.md: 設問が必要です");
  const seen = new Set<string>();
  return blocks.map((block, index) => {
    const prompt = /^Q(\d+)\.[ \t]*(.+)$/m.exec(block);
    if (prompt?.index !== 0 || !prompt[2].trim())
      throw new Error(`knowledge.md: 設問の見出しを確認してください: ${block.slice(0, 50)}`);
    const question = `knowledge.md: Q${prompt[1]}`;
    const content = block.slice(prompt[0].length);
    const delimiters = maskFencedCode(content);
    const details = /^<details\b[^>]*>/im.exec(delimiters);
    if (!details) throw new Error(`${question} の解答を <details> に書いてください`);
    const beforeDetails = content.slice(0, details.index);
    const rows = [...delimiters.slice(0, details.index).matchAll(/^- ([A-Z])\. ([^\n]+)$/gm)];
    const first = rows[0];
    const last = rows.at(-1);
    if (!first || !last) throw new Error(`${question} の選択肢は <details> より前に書いてください`);
    for (let i = 1; i < rows.length; i++) {
      const previous = rows[i - 1];
      if (content.slice(previous.index + previous[0].length, rows[i].index).trim())
        throw new Error(`${question} の選択肢の間に文を書かないでください`);
    }
    if (beforeDetails.slice(last.index + last[0].length).trim())
      throw new Error(`${question} の選択肢と <details> の間に文を書かないでください`);
    const bodySource = beforeDetails.slice(0, first.index);
    const meta =
      /^[ \t]*<!--[ \t]*kind:[ \t]*(single|multiple|boolean);[ \t]*skills:[ \t]*([^;>\n]+?)((?:;[^>\n]*)?)[ \t]*-->[ \t]*$/m.exec(
        bodySource,
      );
    const answerStart = details.index + details[0].length;
    const afterDetails = content.slice(answerStart);
    const detailsEnd = /^<\/details[ \t]*>/im.exec(delimiters.slice(answerStart));
    const answer =
      detailsEnd &&
      /\*\*([A-Z](?:\s*,\s*[A-Z])*)\*\*\s*—\s*([\s\S]*)/.exec(
        afterDetails.slice(0, detailsEnd.index),
      );
    if (!meta || !answer?.[2].trim() || !detailsEnd)
      throw new Error(`${question} の種別・スキル・解説を確認してください`);
    if (
      index < blocks.length - 1 &&
      afterDetails.slice(detailsEnd.index + detailsEnd[0].length).trim()
    )
      throw new Error(`${question} の解答と次の設問の間に文を書かないでください`);
    if (seen.has(prompt[1])) throw new Error(`knowledge.md: Q${prompt[1]} が重複しています`);
    seen.add(prompt[1]);
    const skills = meta[2].split(",").map((v) => v.trim());
    if (skills.some((v) => !v) || new Set(skills).size !== skills.length)
      throw new Error("knowledge.md: スキルが不正です");
    let topics: string[] | undefined;
    let review: boolean | undefined;
    let exam: string[] | undefined;
    for (const annotation of meta[3].split(";").slice(1)) {
      const [, key, value] = /^\s*(topic|review|exam):\s*(.*?)\s*$/.exec(annotation) ?? [];
      if (key === "topic") {
        if (topics !== undefined) throw new Error(`${question} の topic が重複しています`);
        topics = value.split(",").map((v) => v.trim());
      } else if (key === "review") {
        if (review !== undefined) throw new Error(`${question} の review が重複しています`);
        if (value !== "yes" && value !== "no")
          throw new Error(`${question} の review は yes / no にしてください`);
        review = value === "yes";
      } else if (key === "exam") {
        if (exam !== undefined) throw new Error(`${question} の exam が重複しています`);
        exam = value.split(",").map((v) => v.trim());
        if (exam.some((v) => !/^D[1-8]\.[1-9]$/.test(v)))
          throw new Error(`${question} の exam に D2.4 のような項目 ID を指定してください`);
        if (new Set(exam).size !== exam.length)
          throw new Error(`${question} の exam の項目 ID が重複しています`);
      } else {
        throw new Error(`${question} の注記を確認してください`);
      }
    }
    if (topics?.some((v) => !v) || (topics && new Set(topics).size !== topics.length))
      throw new Error(`${question} の topic にトピックのディレクトリ名を指定してください`);
    const labels = rows.map((r) => r[1]);
    const correct = answer[1].split(",").map((s) => s.trim());
    const kind = meta[1] as NonNullable<QuizQuestionSeed["kind"]>;
    if (
      rows.length < 2 ||
      new Set(labels).size !== labels.length ||
      new Set(correct).size !== correct.length ||
      correct.some((v) => !labels.includes(v))
    )
      throw new Error("knowledge.md: 選択肢と正解が一致しません");
    if (kind !== "multiple" && correct.length !== 1)
      throw new Error("単一選択・正誤には正解を1つ書いてください");
    if (
      kind === "boolean" &&
      (rows.length !== 2 || rows[0][2].trim() !== "正しい" || rows[1][2].trim() !== "誤り")
    )
      throw new Error("正誤の選択肢は A. 正しい / B. 誤り にしてください");
    return {
      question: `Q${prompt[1]}`,
      exam,
      letters: labels,
      seed: {
        kind,
        skills,
        ...(topics ? { topics } : {}),
        ...(review !== undefined ? { review } : {}),
        prompt: prompt[2].trim(),
        body: bodySource.replace(meta[0], "").trim(),
        explanation: answer[2].trim(),
        options: rows.map((r) => ({ label: r[2].trim(), isCorrect: correct.includes(r[1]) })),
      },
    };
  });
}
