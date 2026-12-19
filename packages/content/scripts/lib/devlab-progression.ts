import { exerciseEvidence } from "../../../shared/scripts/exercise-evidence.js";
import type { TaskSeed } from "../../src/task-content.js";

export interface Drill {
  id: string;
  after?: string;
  refs?: string[];
  starter: string;
  solution: string;
  test: string;
}
export interface Practice {
  chapter: number;
  q: number | "extra";
  problems: Drill[];
  order?: string[];
}

function decode(text: string | undefined) {
  return text ? Buffer.from(text, "base64").toString("utf8") : "";
}

/** 紙面の番号だけでなく、実際に配布・採点されるファイルと受講者に開く順序を使う。 */
export function chapterPractice(tasks: readonly TaskSeed[]): Practice[] {
  return tasks.flatMap((task): Practice[] => {
    const [, chapter] = /^devlab-ts-ch(\d\d)$/.exec(task.stageId) ?? [];
    if (!chapter) return [];
    const name = task.definition.id.split("/").at(-1) ?? "";
    if (name !== "extra" && !/^q\d\d$/.test(name))
      throw new Error(`開発ラボG の課題名を確認してください　${task.definition.id}`);
    const files = task.bundle.files;
    const problems = task.definition.problems.map(({ id, after, refs }) => ({
      id,
      after,
      refs,
      starter: decode(files[`src/${id}.ts`]),
      solution: decode(task.privateFiles[`solution/src/${id}.ts`]),
      test: decode(files[`tests/${id}.test.ts`]),
    }));
    return [
      {
        chapter: Number(chapter),
        q: name === "extra" ? name : Number(name.slice(1)),
        problems,
        order: task.problemSteps?.map(({ problemId }) => problemId),
      },
    ];
  });
}

const two = (n: number) => String(n).padStart(2, "0");
function unitName({ chapter, q }: Pick<Practice, "chapter" | "q">) {
  return `${two(chapter)}章${q === "extra" ? "発展" : "Q" + two(q)}`;
}
type Evidence = ReturnType<typeof exerciseEvidence>;
type Reviewed = { problem: Drill; evidence: Evidence; unit: string; chapter: number; n: number };

function overlap(current: Evidence, previous: Reviewed[]) {
  return new Set(
    previous.flatMap(({ evidence }) =>
      [...evidence.features].filter(
        (feature) =>
          current.additions.has(feature) && !["property", "call:function", "let"].includes(feature),
      ),
    ),
  );
}
// 主題が構文から判別できる単元は、たとえば switch の復習を単なる比較だけで済ませない。
// 問1〜20のどこかで、指定した復習先と同じ手順を実際に組み合わせたかを調べる。
const focus: Record<string, string[]> = {
  "01章Q01": ["const", "let"],
  "01章Q05": [
    "call:trim",
    "call:slice",
    "call:padStart",
    "call:toLowerCase",
    "call:toUpperCase",
    "template",
  ],
  "01章Q07": ["TSUnionType"],
  "02章Q02": ["optional", "operator:??", "readonly", "type:readonly"],
  "02章Q03": ["ObjectPattern", "SpreadElement", "ArrayPattern"],
  "02章Q05": ["SpreadElement", "call:filter", "call:slice", "call:sort"],
  "02章Q06": ["TSTupleType", "ArrayPattern"],
  "03章Q01": ["TSUnionType"],
  "03章Q02": ["TSUnionType"],
  "03章Q04": ["TSUnionType", "switch"],
  "03章Q05": ["TSUnionType"],
  "03章Q06": ["TSIntersectionType"],
  "04章Q01": ["branch"],
  "04章Q02": ["switch"],
  "04章Q03": ["loop"],
  "04章Q04": ["ContinueStatement", "BreakStatement"],
  "04章Q05": ["TryStatement", "ThrowStatement"],
  "04章Q06": ["unknown", "operator:typeof", "operator:instanceof"],
  "04章Q07": ["never"],
  "05章Q03": ["operator:??", "optional"],
  "05章Q04": ["AssignmentPattern"],
  "05章Q05": ["RestElement"],
  "05章Q06": ["ObjectPattern", "ArrayPattern"],
  "05章Q07": ["TSFunctionType"],
  "05章Q08": ["TSFunctionType", "ArrowFunctionExpression"],
  "05章Q09": ["TSTypePredicate"],
  "06章Q01": ["ClassDeclaration", "ClassMethod"],
  "06章Q03": ["TSInterfaceDeclaration"],
  "06章Q04": ["extends"],
  "07章Q01": ["type:typeof"],
  "07章Q02": ["type:keyof"],
  "07章Q03": ["type:Partial", "type:Required", "type:Readonly"],
  "07章Q04": ["type:Pick", "type:Omit"],
  "07章Q05": ["type:Record"],
  "07章Q06": ["TSTypeParameter"],
  "07章Q07": ["constraint"],
  "08章Q01": ["type:Promise", "call:then"],
  "08章Q02": ["AwaitExpression"],
  "08章Q03": ["fetch"],
  "08章Q04": ["TryStatement", "ThrowStatement"],
  "09章Q01": ["type:Map", "new:Map"],
  "09章Q02": ["type:Set", "new:Set"],
  "09章Q03": ["new:Date", "call:getTime", "call:getMonth", "call:getFullYear"],
  "09章Q04": ["ThrowStatement", "operator:instanceof"],
};

function usesTopic(current: Evidence, previous: Reviewed) {
  const keywords = focus[previous.unit];
  if (!keywords) return overlap(current, [previous]).size > 0;
  return keywords.some(
    (skill) => current.practiced.has(skill) && previous.evidence.topics.has(skill),
  );
}

function median(numbers: number[]) {
  const sorted = numbers.toSorted((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)] ?? 0;
}

function reviewLinks(problem: Drill, unit: string) {
  const lines = [...problem.starter.matchAll(/^\/\/\s*復習[　 \t]+(.+)$/gm)];
  if (!lines.length) return [];
  return lines.flatMap((line) =>
    line[1]
      .trim()
      .split("、")
      .map((text) => {
        const match = /^(?:(\d{2}章Q\d{2}))?問([1-9]\d?)$/.exec(text);
        return match ? `${match[1] ?? unit}問${match[2]}` : `不明「${text}」`;
      }),
  );
}

// 順番や同時実行数そのものが学習目標の問題。経過時間だけでは採点できない。
const timingChecks = new Map([
  ["08章Q02", [7, 8, 9, 10, 11, 12, 15, 16, 19, 20]],
  ["08章Q03", [13, 18, 20]],
  ["08章Q04", [14, 20]],
  ["08章Q05", [4, 6, 7, 14, 19, 20]],
]);
function checkGrading(unit: string, n: number, evidence: Evidence, fail: (reason: string) => void) {
  if (!evidence.registered) fail("実行できる test または it を用意してください");
  if (evidence.disabled.size) fail("採点を省略する only・skip・todo は使えません");
  if (!evidence.imports.size || (!evidence.values.size && !evidence.typed.size))
    fail("この問題の解答を import して、結果または型を検査してください");
  for (const name of evidence.functions) {
    if (!evidence.tested.has(name)) fail(`解答の関数 ${name} に対応する検査がありません`);
    // never 型の引数を取る網羅性検査は、通常の入力で呼び出せない。型と構文を別途検査する。
    else if (
      !(name === "assertNever" && evidence.callsNever && evidence.checks.has("assertNever")) &&
      (!evidence.invoked.has(name) || !evidence.observed.has(name))
    )
      fail(`関数 ${name} の実行結果を検査してください`);
  }
  if (evidence.valueExport && !evidence.values.size && (evidence.runtimeChanges || n >= 11))
    fail("型に加えて、実行したときの値も検査してください");
  if (n >= 16 && evidence.valueExport && evidence.inputs.size < 2)
    fail("異なる入力や状態で少なくとも2通りの結果を検査してください");
  if (n === 20 && evidence.valueExport && evidence.inputs.size < 3)
    fail("問20では正常な入力、境界値、例外や別の分岐を区別して検査してください");
  if (n >= 16 && !evidence.valueExport && evidence.typed.size < 2)
    fail("型だけの問題にも、異なる条件の型検査が必要です");
  if (evidence.unsafePredicates.length)
    fail(
      `${evidence.unsafePredicates.join("、")} の型述語は NaN などの number を偽側に残します。値の検査を分けてください`,
    );
  if (/^01章Q0[12378]$/.test(unit) && !evidence.readsSource)
    fail("型の結果だけでなく、指定した宣言・型注釈・型推論の使い方も検査してください");
  if (unit === "03章Q07" && (n <= 8 || n === 17 || n === 18 || n === 21) && !evidence.readsSource)
    fail("指定した定数を as const で宣言したかも検査してください");
  if (
    (unit === "04章Q02" || (unit === "04章Q05" && n === 20) || (unit === "04章Q06" && n === 16)) &&
    (!evidence.features.has("switch") ||
      !evidence.readsSource ||
      !evidence.checks.has("SwitchStatement"))
  )
    fail("switch を用いる解答と、その構文を確かめる採点が必要です");
  // 問12〜14は throw と never を返す関数を単独で練習する。
  if (
    unit === "04章Q07" &&
    ![12, 13, 14].includes(n) &&
    (!evidence.callsNever || !evidence.readsSource || !evidence.checks.has("assertNever"))
  )
    fail("網羅性を検査する assertNever の呼び出しを解答と採点の両方で確認してください");
  if (
    unit === "05章Q07" &&
    n >= 13 &&
    n <= 15 &&
    ![...evidence.callbacks.values()].some((c) => c.size >= 2)
  )
    fail("同じ関数に、文字数とは異なる評価を含む2種類以上のコールバックを渡して採点してください");
  if (/^07章Q0[678]$/.test(unit)) {
    if (!evidence.genericFunctions.length) fail("型引数を使った関数がありません");
    for (const name of evidence.genericFunctions) {
      if (!evidence.signatures.has(name) || (evidence.concreteTypes.get(name)?.size ?? 0) < 2)
        fail(`${name} の総称型と、異なる2通りの型引数を明示した戻り値を検査してください`);
    }
  }
  if (
    (unit === "08章Q03" || (unit === "08章Q04" && n === 14) || (unit === "08章Q05" && n === 20)) &&
    (!evidence.topics.has("fetch") || !evidence.mocksFetch)
  )
    fail("fetch を使って取得し、採点中は fetch の応答をテスト側で指定してください");
  const timing = timingChecks.get(unit);
  if (timing?.includes(n) && !evidence.checksTiming)
    fail("取得の開始順と完了のタイミングを制御して、逐次処理と並列処理を区別してください");
  if (
    ((unit === "08章Q05" && [6, 7, 14, 19, 20].includes(n)) || (unit === "08章Q03" && n === 20)) &&
    !evidence.checksRejection
  )
    fail("取得の一部だけを失敗させたときの結果を確認してください");
}

// 課題そのものを消した場合も見落とさない。章にQを足す場合は末尾の番号を更新する。
const lastQ = [1, 8, 8, 8, 8, 10, 5, 8, 5, 5];

export function courseProgressionIssues(practices: readonly Practice[]) {
  const issues = progressionIssues(practices);
  const units = new Set(practices.map(unitName));
  for (const [chapter, last] of lastQ.entries()) {
    for (let q = 1; q <= last; q++) {
      const unit = unitName({ chapter, q });
      if (!units.has(unit)) issues.push(`${unit}　課題が見つかりません`);
    }
    if (chapter > 0 && !units.has(unitName({ chapter, q: "extra" })))
      issues.push(`${two(chapter)}章　発展問題が見つかりません`);
  }
  for (const practice of practices) {
    const { chapter, q, problems } = practice;
    if (chapter === 0 && !problems.length) issues.push("00章　環境確認の問題がありません");
    if (q === "extra" && problems.length < 2)
      issues.push(`${unitName(practice)}　発展問題は2問必要です`);
    if (chapter === 9 && q === 5 && problems.length < 24)
      issues.push("09章Q05　モジュールを組み合わせる4問が必要です");
  }
  return issues;
}

/** 復習先の記載と、模範解答・採点の実質は別々に検査する。 */
export function progressionIssues(practices: readonly Practice[]) {
  const history = new Map<string, Reviewed>();
  const issues: string[] = [];
  const order = (p: Practice) => p.chapter * 100 + (p.q === "extra" ? 99 : p.q);
  const seen = new Set<string>();
  const shapes = new Map<string, string>();
  for (const practice of practices.toSorted((a, b) => order(a) - order(b))) {
    const { chapter, q, problems } = practice;
    const unit = unitName(practice);
    const regular = chapter > 0 && q !== "extra";
    const previousUnits = seen.size;
    const failUnit = (message: string) => issues.push(`${unit}　${message}`);
    if (regular) {
      if (seen.has(unit)) failUnit("同じQが重複しています");
      if (q > 1 && !seen.has(unitName({ chapter, q: q - 1 }))) failUnit("1つ前のQが見つかりません");
      if (problems.length < 21)
        failUnit("問1〜20の個別のファイルと、その後の応用・総合問題が必要です");
      if (
        practice.order?.length !== problems.length ||
        problems.some((p, i) => practice.order?.[i] !== p.id)
      )
        failUnit("動画の after から決まる出題順が問番号と一致しません");
    }
    const operations: number[] = [];
    const earlier = new Set<string>();
    const covered = new Set<string>();
    const practiced = new Set<string>();
    const practicedParts = new Set<string>();

    const linkedBands = [0, 0, 0, 0];
    const priorBands = [0, 0, 0, 0];
    let sharedLocal = 0;
    let sharedPrior = 0;
    for (const [i, p] of problems.entries()) {
      const n = i + 1;
      const step = regular && n <= 20;
      const fail = (message: string) => issues.push(`${unit}問${n} (${p.id})　${message}`);
      if (!p.solution || !p.starter || !p.test) {
        fail("雛形、解答、採点のいずれかが空です");
        continue;
      }
      if (
        step &&
        (!p.id.startsWith(`q${two(q)}-${two(n)}-`) ||
          !p.starter.trimStart().startsWith(`// 問${n} `))
      )
        fail("ID、雛形の問番号、出題順が一致しません");
      if (regular && !step && /^q\d\d-\d\d-/.test(p.id)) fail("個別演習は20問までです");
      let evidence: Evidence;
      try {
        evidence = exerciseEvidence(p.id, p.starter, p.solution, p.test);
      } catch (error) {
        fail(`TypeScript を解析できません　${String(error)}`);
        continue;
      }
      checkGrading(unit, regular ? n : chapter === 0 ? 1 : 21, evidence, fail);
      if (chapter === 0) continue;
      const links = reviewLinks(p, unit);
      const targets: Reviewed[] = [];
      for (const link of new Set(links)) {
        const target = history.get(link);
        if (!target) {
          fail(`未習または存在しない復習先です　${link}`);
          continue;
        }
        targets.push(target);
        if (target.unit !== unit) {
          const ref =
            (target.chapter === chapter ? "" : `devlab-ts-ch${two(target.chapter)}:`) +
            target.problem.after;
          if (!p.refs?.includes(ref)) fail(`${link} の動画を refs に指定してください　${ref}`);
        }
      }
      if (new Set(links).size !== links.length) fail("復習先が重複しています");
      const local = targets.filter((item) => item.unit === unit);
      const prior = targets.filter((item) => item.unit !== unit);
      const units = new Set(prior.map((item) => item.unit));
      if (step) {
        for (const item of prior) {
          covered.add(item.unit);
          if (usesTopic(evidence, item)) practiced.add(item.unit);
        }
      }
      if (regular && n >= 11 && !local.length)
        fail("同じQで練習した手順を組み合わせ、復習先を明記してください");
      if (n >= 16 && previousUnits > 0 && !prior.length) fail("前のQの内容を組み合わせてください");
      if (!regular && prior.length < 2) fail("発展問題には既習の演習を2問以上組み合わせてください");
      const fingerprint = evidence.work.join("|");
      if ((!step || n >= 16) && evidence.work.every((part) => practicedParts.has(part))) {
        fail("既出の解答を並べるだけで解けます。結果を次の処理に渡す設問を加えてください");
      }
      for (const part of evidence.work) practicedParts.add(part);
      if (step) {
        const band = Math.floor(i / 5);
        if (local.length) linkedBands[band]++;
        if (prior.length) priorBands[band]++;
        operations.push(evidence.operations);
        if (n >= 16) {
          for (const prev of units) earlier.add(prev);
          if (overlap(evidence, local).size) sharedLocal++;
          if (overlap(evidence, prior).size) sharedPrior++;
          if (evidence.operations < 2)
            fail("雛形に対する処理の追加が少なく、単一操作や型の修正だけで解けます");
          if (!fingerprint) fail("雛形から実装の構造が変わっていません");
          const copy = shapes.get(fingerprint);
          if (copy) fail(`${copy} と実装の構造が同じです。独立した判断や変換を加えてください`);
        }
        if (fingerprint) shapes.set(fingerprint, `${unit}問${n}`);
        if (n === 20) {
          if (local.length < 2 || units.size < Math.min(2, previousUnits))
            fail(
              "問20は同じQの2問以上と、既習の異なる2つのQ（1つならそのQ）を組み合わせてください",
            );
          const reused = new Set(
            prior.filter((item) => overlap(evidence, [item]).size).map((item) => item.unit),
          );
          if (reused.size < Math.min(2, previousUnits))
            fail("問20で復習先の異なるQから実際の操作を組み合わせてください");
          if (evidence.additions.size < 3 || evidence.operations < 4)
            fail("問20に異なる処理や型操作を組み合わせてください");
        }
        history.set(`${unit}問${n}`, { problem: p, unit, chapter, n, evidence });
      }
    }
    if (regular) {
      if (linkedBands[1] < 3) failUnit("問6〜10の少なくとも3問で同じQの前半を再利用してください");
      if (previousUnits > 0 && priorBands[2] < 3)
        failUnit("問11〜15の少なくとも3問で前のQを復習してください");
      if (sharedLocal < 3 || (previousUnits > 0 && sharedPrior < 3))
        failUnit("問16〜20の解答で復習先と共通する操作が3問未満です。参照と実装を照合してください");
      if (earlier.size < Math.min(2, previousUnits))
        failUnit("問16〜20の復習先が1つのQに偏っています");
      if (operations.length === 20) {
        const bands = [0, 5, 10, 15].map((start) => median(operations.slice(start, start + 5)));
        // 5問のうち2問が簡単すぎても中央値だけでは分からない。前の区間からの大きな逆戻りも拾う。
        for (const [index, count] of operations.entries()) {
          const previous = bands[Math.floor(index / 5) - 1];
          if (index >= 5 && count * 3 < previous * 2)
            failUnit(
              `問${index + 1}の操作数（${count}）が前の5問の中央値（${previous}）の3分の2を下回ります。前の手順を使う場面を加えてください`,
            );
        }
        if (operations[19] <= bands[2])
          failUnit(
            "問20が問11〜15の標準的な処理量に戻っています。複数の処理を組み合わせてください",
          );
        if (bands.some((value, index) => index > 0 && value <= bands[index - 1]))
          failUnit(`5問ごとの実装する操作数の中央値が伸びていません（${bands.join(" → ")}）`);
      }
      for (const previous of seen) {
        if (previous.startsWith(two(chapter) + "章") && !covered.has(previous))
          failUnit(previous + " の演習が問1〜20で一度も使われていません");
        else if (previous.startsWith(two(chapter) + "章") && !practiced.has(previous))
          failUnit(
            previous +
              " の復習先と同じ操作が問1〜20にありません。復習先の題材だけでなく手順も使ってください",
          );
      }
      seen.add(unit);
    }
  }
  return issues;
}
