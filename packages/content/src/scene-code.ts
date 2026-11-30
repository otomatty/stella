import type { SceneTimeline } from "./scene-timeline.js";
import type {
  BoardMotion,
  Issue,
  NarratedBeat,
  SceneRole,
  SceneState,
} from "./video-storyboard.js";

type CodeCategory = "fixed" | "free";
const CODE_CATEGORIES = ["fixed", "free"] as const;
type CodeClassification = Record<number, Record<number, CodeCategory>>;

export interface CodeBeat extends NarratedBeat {
  type?: number[];
  focus?: number[];
  part?: { line: number; text: string; note?: string; nth?: number };
  classify?: Partial<Record<CodeCategory, { line: number; text: string }[]>>;
  set?: Record<string, string>;
  calc?: { on: string; expr: string; result: string };
  plot?: { at: number; label: string };
  range?: [number, number];
  snap?: { to: number; label: string };
  tick?: { at: number; kind: "cross" | "check" }[];
  row?: number[];
  mark?: { line: number; kind: "cross" | "check" }[];
  clear?: number[];
  figure?: Omit<BoardMotion, "zoom">;
}
export interface CodeScene {
  sources?: import("./video-storyboard.js").SceneSource[];
  kind: "code";
  id: string;
  role?: SceneRole;
  think?: number;
  point?: number;
  title: string;
  code: string[];
  show?: boolean | number[];
  reset?: boolean;
  panel?:
    | { kind: "figure"; board: string }
    | { kind: "values"; items: string[] }
    | { kind: "numberLine"; from: number; to: number; items?: string[] }
    | { kind: "calls"; rows: { call: string; result: string; note?: string }[] };
  beats: CodeBeat[];
}
export interface CodeState {
  visible: number[];
  values: Record<string, string>;
  rows: number[];
  marks: Record<number, "cross" | "check">;
  classification?: CodeClassification;
  numberLine?: {
    point?: { at: number; label: string };
    range?: [number, number];
    arrow?: { from: number; to: number; label: string };
    ticks: Record<number, "cross" | "check">;
  };
}
export interface CodeSceneState {
  kind: "code";
  start: CodeState;
  beats: { before: CodeState; after: CodeState }[];
  end: CodeState;
  figure?: SceneState;
}

/** DOM の Range と同じ UTF-16 の位置で、左から重ならない一致を取る。 */
export function codePartOffset(line: string, text: string, nth = 1): number {
  if (!text || !Number.isInteger(nth) || nth < 1) return -1;
  let offset = -text.length;
  for (let i = 0; i < nth; i++) {
    offset = line.indexOf(text, offset + text.length);
    if (offset === -1) break;
  }
  return offset;
}

/** 一致した部分の文字ごとの位置を返す。 */
function* matchingCodeOffsets(line: string, text: string) {
  for (
    let offset = line.indexOf(text);
    offset !== -1;
    offset = line.indexOf(text, offset + text.length)
  )
    for (let i = offset; i < offset + text.length; i++) yield i;
}

export function addsCodeClassification({ before, after }: CodeSceneState["beats"][number]) {
  return Object.entries(after.classification ?? {}).some(([line, offsets]) =>
    Object.entries(offsets).some(
      ([offset, kind]) => before.classification?.[Number(line)]?.[Number(offset)] !== kind,
    ),
  );
}

export function codeSceneState(scene: CodeScene, figure?: SceneState): CodeSceneState {
  const start: CodeState = {
    visible: Array.isArray(scene.show)
      ? [...scene.show].sort((a, b) => a - b)
      : scene.show
        ? scene.code.map((_, i) => i)
        : [],
    values: {},
    rows: [],
    marks: {},
    ...(scene.panel?.kind === "numberLine" ? { numberLine: { ticks: {} } } : {}),
  };
  let current = start;
  const beats = scene.beats.map((beat) => {
    const before = structuredClone(current);
    current = structuredClone(current);
    for (const line of beat.clear ?? []) {
      current.visible = current.visible.filter((n) => n !== line);
      delete current.marks[line];
      if (current.classification) delete current.classification[line];
    }
    current.visible = [...new Set([...current.visible, ...(beat.type ?? [])])].sort(
      (a, b) => a - b,
    );
    for (const kind of CODE_CATEGORIES)
      for (const { line, text } of beat.classify?.[kind] ?? []) {
        for (const offset of matchingCodeOffsets(scene.code[line], text)) {
          current.classification ??= {};
          current.classification[line] ??= {};
          current.classification[line][offset] = kind;
        }
      }
    if (current.classification && !Object.keys(current.classification).length)
      delete current.classification;
    current.values = { ...current.values, ...beat.set };
    if (beat.calc) current.values = { ...current.values, [beat.calc.on]: beat.calc.result };
    current.rows = [...new Set([...current.rows, ...(beat.row ?? [])])].sort((a, b) => a - b);
    if (scene.panel?.kind === "numberLine") {
      current.numberLine ??= { ticks: {} };
      const line = current.numberLine;
      if (beat.plot) {
        line.point = { ...beat.plot };
        delete line.arrow;
      }
      if (beat.range) line.range = [...beat.range];
      if (beat.snap && line.point) {
        line.arrow = { from: line.point.at, ...beat.snap };
        line.point = { at: beat.snap.to, label: String(beat.snap.to) };
      }
      for (const tick of beat.tick ?? []) line.ticks[tick.at] = tick.kind;
    }
    for (const mark of beat.mark ?? []) current.marks[mark.line] = mark.kind;
    return { before, after: structuredClone(current) };
  });
  return {
    kind: "code",
    start,
    beats,
    end: structuredClone(current),
    ...(figure ? { figure } : {}),
  };
}
/** ASCII は半角、それ以外は全角として数える。 */
export function codeLineWidth(text: string): number {
  return Array.from(text).reduce((n, c) => n + (/[\x20-\x7e\uff61-\uff9f]/u.test(c) ? 0.5 : 1), 0);
}
export function validateCodeLines(code: unknown[], path: string, lineBreak = /[\r\n\t]/u): Issue[] {
  const issues: Issue[] = [];
  code.forEach((line, i) => {
    const at = `${path}[${i}]`;
    if (typeof line !== "string" || lineBreak.test(line))
      issues.push({
        level: "error",
        path: at,
        message: "1行の文字列にしてください（字下げは空白）",
      });
    else if (codeLineWidth(line) > 40)
      issues.push({ level: "error", path: at, message: "全角換算40字以内にしてください" });
  });
  return issues;
}
/** 不正な形は状態計算に渡さず、JSON の誤りをまとめて報告する。 */
export function validateCodeScene(
  input: Record<string, unknown>,
  path: string,
  schema: 1 | 2 = 1,
): Issue[] {
  const issues: Issue[] = [];
  const error = (p: string, message: string) => issues.push({ level: "error", path: p, message });
  const obj = (v: unknown): v is Record<string, unknown> =>
    typeof v === "object" && v !== null && !Array.isArray(v);
  const text = (v: unknown, p: string) => {
    if (typeof v !== "string" || !v.trim() || /[\r\n\t]/u.test(v))
      error(p, "空でない1行の文字列にしてください");
  };
  const list = (v: unknown, p: string, max = 14): unknown[] => {
    if (!Array.isArray(v)) {
      error(p, "配列にしてください");
      return [];
    }
    if (!v.length || v.length > max) error(p, `1〜${max}個にしてください`);
    return v;
  };
  const code = list(input.code, `${path}.code`);
  issues.push(...validateCodeLines(code, `${path}.code`));
  const panel = obj(input.panel) ? input.panel : undefined;
  const names = new Set<string>();
  let rowCount = 0;
  if (input.panel !== undefined) {
    if (!panel || !["values", "calls", "numberLine", "figure"].includes(String(panel.kind)))
      error(`${path}.panel`, "values・calls・numberLine・figureのパネルにしてください");
    else if (panel.kind === "values" || panel.kind === "numberLine") {
      if (panel.kind === "numberLine") {
        if (
          !Number.isInteger(panel.from) ||
          !Number.isInteger(panel.to) ||
          Number(panel.from) >= Number(panel.to) ||
          Number(panel.to) - Number(panel.from) > 7
        )
          error(`${path}.panel`, "from < to の整数で、目盛りは2〜8個にしてください");
      }
      const items =
        panel.kind === "numberLine" &&
        (panel.items === undefined || (Array.isArray(panel.items) && panel.items.length === 0))
          ? []
          : list(panel.items, `${path}.panel.items`);
      for (const [i, v] of items.entries()) {
        text(v, `${path}.panel.items[${i}]`);
        if (typeof v === "string") {
          if (names.has(v)) error(`${path}.panel.items[${i}]`, "名前が重複しています");
          names.add(v);
        }
      }
    } else if (panel.kind === "figure") {
      text(panel.board, `${path}.panel.board`);
    } else {
      const rows = list(panel.rows, `${path}.panel.rows`);
      rowCount = rows.length;
      rows.forEach((v, i) => {
        const p = `${path}.panel.rows[${i}]`;
        if (!obj(v)) {
          error(p, "オブジェクトにしてください");
          return;
        }
        text(v.call, `${p}.call`);
        text(v.result, `${p}.result`);
        if (v.note !== undefined) text(v.note, `${p}.note`);
      });
    }
  }
  const line = (v: unknown, p: string, count = code.length) => {
    if (!Number.isInteger(v) || Number(v) < 0 || Number(v) >= count)
      error(p, "存在する行の0始まりの番号にしてください");
  };
  if (Array.isArray(input.show)) {
    input.show.forEach((v, i) => {
      line(v, `${path}.show[${i}]`);
    });
    if (new Set(input.show).size !== input.show.length)
      error(`${path}.show`, "番号が重複しています");
  } else if (input.show !== undefined && typeof input.show !== "boolean") {
    error(`${path}.show`, "真偽値か行番号の配列にしてください");
  }
  if (input.reset !== undefined) {
    if (panel?.kind !== "figure")
      error(`${path}.reset`, "reset は figure パネルだけに指定できます");
    else if (typeof input.reset !== "boolean") error(`${path}.reset`, "真偽値にしてください");
  }
  const box = (v: unknown, p: string) => {
    if (
      (panel?.kind !== "values" && panel?.kind !== "numberLine") ||
      typeof v !== "string" ||
      !names.has(v)
    )
      error(p, "values・numberLineパネルの存在する箱の名前にしてください");
  };
  if (!Array.isArray(input.beats)) return issues;
  const visible = new Set(
    Array.isArray(input.show) ? input.show : input.show === true ? code.map((_, i) => i) : [],
  );
  let plotted = false;
  const position = (v: unknown, p: string, integer = false) => {
    if (
      typeof v !== "number" ||
      !Number.isFinite(v) ||
      (integer && !Number.isInteger(v)) ||
      v < Number(panel?.from) ||
      v > Number(panel?.to)
    )
      error(p, "数直線の範囲内の数にしてください（目盛り・区間の端は整数）");
  };
  input.beats.forEach((b, i) => {
    if (!obj(b)) return;
    const p = `${path}.beats[${i}]`;
    if (b.figure !== undefined && panel?.kind !== "figure")
      error(`${p}.figure`, "figure は figure パネルだけに指定できます");
    for (const key of ["plot", "range", "snap", "tick"] as const) {
      const value = b[key];
      if (value === undefined) continue;
      if (panel?.kind !== "numberLine")
        error(`${p}.${key}`, `${key}はnumberLineパネルだけに指定できます`);
      if (key === "range") {
        if (!Array.isArray(value) || value.length !== 2)
          error(`${p}.range`, "2つの整数にしてください");
        else {
          value.forEach((v, j) => {
            position(v, `${p}.range[${j}]`, true);
          });
          if (Number(value[0]) >= Number(value[1]))
            error(`${p}.range`, "小さい整数から順に指定してください");
        }
      } else if (key === "tick") {
        list(value, `${p}.tick`, 8).forEach((v, j) => {
          const q = `${p}.tick[${j}]`;
          if (!obj(v)) {
            error(q, "オブジェクトにしてください");
            return;
          }
          position(v.at, `${q}.at`, true);
          if (v.kind !== "cross" && v.kind !== "check")
            error(`${q}.kind`, "cross・checkから選んでください");
        });
      } else {
        if (!obj(value)) error(`${p}.${key}`, "オブジェクトにしてください");
        else {
          position(value[key === "plot" ? "at" : "to"], `${p}.${key}`, key === "snap");
          text(value.label, `${p}.${key}.label`);
        }
        if (key === "snap" && !plotted) error(`${p}.snap`, "前の文でplotを指定してください");
      }
    }
    if (b.plot !== undefined) plotted = true;
    for (const key of ["type", "focus", "clear", "row"] as const) {
      if (b[key] === undefined) continue;
      if (key === "row" && panel?.kind !== "calls")
        error(`${p}.row`, "rowはcallsパネルだけに指定できます");
      const values = list(b[key], `${p}.${key}`);
      values.forEach((v, j) => {
        line(v, `${p}.${key}[${j}]`, key === "row" ? rowCount : code.length);
      });
      if (new Set(values).size !== values.length) error(`${p}.${key}`, "番号が重複しています");
    }
    if (Array.isArray(b.clear)) for (const n of b.clear) visible.delete(n);
    if (Array.isArray(b.type)) for (const n of b.type) visible.add(n);
    if (b.classify !== undefined) {
      const q = `${p}.classify`;
      if (schema !== 2) error(q, "classify は schema 2 のコードの場面だけに指定できます");
      else if (
        !obj(b.classify) ||
        (b.classify.fixed === undefined && b.classify.free === undefined)
      )
        error(q, "fixed・free のいずれかを持つオブジェクトにしてください");
      else {
        const fixed = new Map<number, Set<number>>();
        for (const kind of CODE_CATEGORIES) {
          if (b.classify[kind] === undefined) continue;
          list(b.classify[kind], `${q}.${kind}`, 12).forEach((item, j) => {
            const at = `${q}.${kind}[${j}]`;
            if (!obj(item)) {
              error(at, "オブジェクトにしてください");
              return;
            }
            line(item.line, `${at}.line`);
            if (
              typeof item.text !== "string" ||
              !item.text.length ||
              /[\r\n\t\u0085\u2028\u2029]/u.test(item.text)
            ) {
              error(`${at}.text`, "空でない1行の文字列にしてください");
              return;
            }
            if (typeof item.line !== "number") return;
            const source = code[item.line];
            if (typeof source !== "string") return;
            if (!visible.has(item.line))
              error(`${at}.line`, "色分けは出ている行に指定してください");
            if (!source.includes(item.text)) {
              error(`${at}.text`, "行に存在する部分を指定してください");
              return;
            }
            const offsets = matchingCodeOffsets(source, item.text);
            if (kind === "fixed") {
              const seen = fixed.get(item.line) ?? new Set<number>();
              for (const offset of offsets) seen.add(offset);
              fixed.set(item.line, seen);
            } else {
              const seen = fixed.get(item.line);
              if ([...offsets].some((offset) => seen?.has(offset)))
                error(`${at}.text`, "同じ文字に fixed と free を指定できません");
            }
          });
        }
      }
    }
    if (b.part !== undefined) {
      if (!obj(b.part)) error(`${p}.part`, "オブジェクトにしてください");
      else {
        line(b.part.line, `${p}.part.line`);
        text(b.part.text, `${p}.part.text`);
        const nth = b.part.nth === undefined ? 1 : b.part.nth;
        const validNth = typeof nth === "number" && Number.isInteger(nth) && nth >= 1;
        if (!validNth) error(`${p}.part.nth`, "1以上の整数にしてください");
        const note = b.part.note;
        if (
          note !== undefined &&
          (typeof note !== "string" ||
            !note.trim() ||
            /[\r\n\t\u0085\u2028\u2029]/u.test(note) ||
            Array.from(note).length > 8)
        )
          error(`${p}.part.note`, "空でない1行の文字列（8字以内）にしてください");
        const source = code[Number(b.part.line)];
        if (
          validNth &&
          typeof b.part.text === "string" &&
          b.part.text.length > 0 &&
          typeof source === "string" &&
          codePartOffset(source, b.part.text, nth) === -1
        )
          error(
            `${p}.part.text`,
            nth === 1 ? "行に存在する部分を指定してください" : `行に${nth}個目の一致がありません`,
          );
      }
    }
    if (b.set !== undefined) {
      if (!obj(b.set) || !Object.keys(b.set).length)
        error(`${p}.set`, "名前と値のオブジェクトにしてください");
      else
        for (const [name, value] of Object.entries(b.set)) {
          box(name, `${p}.set.${name}`);
          text(value, `${p}.set.${name}`);
        }
    }
    if (b.calc !== undefined) {
      if (!obj(b.calc)) error(`${p}.calc`, "オブジェクトにしてください");
      else {
        box(b.calc.on, `${p}.calc.on`);
        text(b.calc.expr, `${p}.calc.expr`);
        text(b.calc.result, `${p}.calc.result`);
      }
    }
    if (b.mark !== undefined)
      list(b.mark, `${p}.mark`).forEach((m, j) => {
        const q = `${p}.mark[${j}]`;
        if (!obj(m)) {
          error(q, "オブジェクトにしてください");
          return;
        }
        line(m.line, `${q}.line`);
        if (m.kind !== "cross" && m.kind !== "check")
          error(`${q}.kind`, "cross・checkから選んでください");
      });
  });
  if (issues.length || !(input.beats as unknown[]).every(obj)) return issues;
  const scene = input as unknown as CodeScene;
  if (scene.code.every((line) => !line.trim() || line.trimStart().startsWith("//")))
    error(
      `${path}.code`,
      "コメントと空行だけのコードの場面です。操作は実画面（view）、関係や流れ、ルールは概念図（board）で見せてください",
    );
  if (scene.panel?.kind !== "figure") issues.push(...validateCodeMotion(scene, path, [], schema));
  return issues;
}

/** figure では引き継いだ図の状態も使って、文ごとの動きを確かめる。 */
export function validateCodeMotion(
  scene: CodeScene,
  path: string,
  figureChanged: boolean[] = [],
  schema: 1 | 2 = 1,
): Issue[] {
  const issues: Issue[] = [];
  const error = (path: string, message: string) => issues.push({ level: "error", path, message });
  const states = codeSceneState(scene);
  scene.beats.forEach((beat, i) => {
    const p = `${path}.beats[${i}]`,
      { before, after } = states.beats[i];
    for (const n of [
      ...(beat.focus ?? []),
      ...(beat.part ? [beat.part.line] : []),
      ...(beat.mark ?? []).map((m) => m.line),
    ])
      if (!after.visible.includes(n)) error(p, "強調・印は出ている行に指定してください");
    if ((beat.type ?? []).some((n) => beat.clear?.includes(n)))
      error(p, "同じ行をtypeとclearに指定できません");
    if (beat.calc && Object.hasOwn(beat.set ?? {}, beat.calc.on))
      error(p, "同じ箱をsetとcalcに指定できません");
    const previous = scene.beats[i - 1];
    const focusChanged = after.visible.some((line) => {
      if (!scene.code[line]) return false;
      const wasDim = !!previous?.focus?.length && !previous.focus.includes(line);
      const isDim = !!beat.focus?.length && !beat.focus.includes(line);
      return wasDim !== isDim;
    });
    const visualState = (state: CodeState) => ({
      ...state,
      visible: state.visible.filter((line) => scene.code[line].length > 0),
    });
    const partChanged = JSON.stringify(previous?.part) !== JSON.stringify(beat.part);
    if (
      JSON.stringify(visualState(before)) === JSON.stringify(visualState(after)) &&
      !focusChanged &&
      !partChanged &&
      !beat.calc &&
      !beat.term &&
      !beat.dialog &&
      !figureChanged[i]
    )
      issues.push({
        level: schema === 2 ? "warning" : "error",
        path: p,
        message: "絵が変わる動きを指定してください（空振りです）",
      });
  });
  return issues;
}

/** 全行を順に打つ。Unicodeの文字単位で、全体を読み上げ時間の7割以内に終える。 */
export function codeFrame(
  scene: CodeScene,
  state: CodeSceneState,
  timing: SceneTimeline,
  time: number,
) {
  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  let index = -1;
  timing.beats.forEach((b, i) => {
    if (time >= b.start) index = i;
  });
  const beat = index < 0 ? undefined : scene.beats[index];
  const timed = index < 0 ? undefined : timing.beats[index];
  const before = index < 0 ? state.start : state.beats[index].before;
  const after = index < 0 ? state.start : state.beats[index].after;
  const elapsed = timed ? time - timed.start : 0;
  const previous = index > 0 ? scene.beats[index - 1] : undefined;
  const focusProgress = 1 - (1 - clamp(elapsed / 0.3)) ** 3;
  const lineOpacity = (line: number) => {
    const from = previous?.focus?.length && !previous.focus.includes(line) ? 0.38 : 1;
    const to = beat?.focus?.length && !beat.focus.includes(line) ? 0.38 : 1;
    return from + (to - from) * focusProgress;
  };
  const duration = timed ? (timed.speechEnd ?? timed.end) - (timed.speechStart ?? timed.start) : 0;
  const typed = (beat?.type ?? []).filter((n) => !before.visible.includes(n));
  const total = typed.reduce((n, line) => n + Array.from(scene.code[line]).length, 0);
  const typingDuration = Math.min(total * 0.055, duration * 0.7);
  let remaining = Math.floor(
    total * (typingDuration > 0 ? clamp(elapsed / typingDuration) : 1) + 1e-9,
  );
  const lengths: Record<number, number> = {};
  for (const n of typed) {
    lengths[n] = Math.min(remaining, Array.from(scene.code[n]).length);
    remaining -= lengths[n];
  }
  return {
    lines: scene.code.map((text, n) => ({
      text: after.visible.includes(n)
        ? Array.from(text)
            .slice(0, lengths[n] ?? Infinity)
            .join("")
        : "",
      visible: after.visible.includes(n),
      opacity: lineOpacity(n),
      mark:
        after.visible.includes(n) &&
        (lengths[n] === undefined || lengths[n] === Array.from(text).length)
          ? after.marks[n]
          : undefined,
    })),
    numberLine: after.numberLine
      ? {
          ...after.numberLine,
          point: after.numberLine.point
            ? {
                ...after.numberLine.point,
                label:
                  beat?.snap && elapsed < 1 && before.numberLine?.point
                    ? before.numberLine.point.label
                    : after.numberLine.point.label,
                at:
                  beat?.snap && before.numberLine?.point
                    ? before.numberLine.point.at +
                      (after.numberLine.point.at - before.numberLine.point.at) *
                        (1 - (1 - clamp(elapsed / 1)) ** 3)
                    : after.numberLine.point.at,
              }
            : undefined,
          opacity: beat?.plot ? clamp(elapsed / 0.4) : 1,
        }
      : undefined,
    part: beat?.part,
    values: after.values,
    oldValues: before.values,
    rows: after.rows,
    newRows: beat?.row ?? [],
    activeValues: [...Object.keys(beat?.set ?? {}), ...(beat?.calc ? [beat.calc.on] : [])],
    valueProgress: clamp(elapsed / 0.6),
    calc: beat?.calc,
    resultProgress: clamp(
      (elapsed - Math.min(0.65, duration * 0.25)) / Math.min(0.4, Math.max(0.01, duration * 0.2)),
    ),
    typingDuration,
  };
}
