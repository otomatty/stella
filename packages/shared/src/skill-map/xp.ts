/**
 * 経験値とレベル — 純関数。I/O を持たない。
 *
 * ## XP の式
 *
 * ```
 * xp = 10 × 完了レッスン数 + 30 × 合格クイズ数 + 200 × クリアしたステージ数
 *    + 30 × 合格した本の章・記事のクイズ数 + 100 × 読了した本の数
 * ```
 *
 * 単位を「レッスン 10」に取り、クイズはその 3 倍、ステージ 1 本のクリアは 20 レッスンぶんの
 * 重みにしてある。数字はチューニング前提の初期値で、内訳 (`XpBreakdown`) を返すので
 * 係数を変えても画面側は壊れない。
 *
 * ## レベル曲線
 *
 * Lv n → Lv n+1 に必要な XP は `50n + 50` (100, 150, 200, 250 …) の等差。累積すると
 *
 * ```
 * xpForLevel(n) = Σ[k=1..n-1] (50k + 50) = (n - 1) × (25n + 50)
 * ```
 *
 * で、Lv1 = 0 / Lv2 = 100 / Lv3 = 250 / Lv4 = 450 の素直な二次曲線になる。逆関数は
 *
 * ```
 * levelFromXp(xp) = floor((-25 + √(5625 + 100 × xp)) / 50)
 * ```
 *
 * (`25n² + 25n - 50 ≤ xp` を解いたもの)。境界の XP がちょうど整数になるので、平方根の
 * 丸め誤差で 1 段ずれないよう `xpForLevel` と突き合わせて補正する。
 */

/** XP の内訳。係数を変えても画面が壊れないように、素の件数も一緒に返す。 */
export interface XpBreakdown {
  completedLessons: number;
  passedQuizzes: number;
  clearedStages: number;
  /** 合格した本の章と記事のクイズの数 (1 件 `XP_PER_QUIZ`)。 */
  passedReadingQuizzes: number;
  /** 読了した本 (全章に合格した本) の数。 */
  completedBooks: number;
  fromLessons: number;
  fromQuizzes: number;
  fromStages: number;
  fromReadingQuizzes: number;
  fromBooks: number;
  total: number;
}

export const XP_PER_LESSON = 10;
export const XP_PER_QUIZ = 30;
export const XP_PER_STAGE = 200;
export const XP_PER_BOOK = 100;

function nonNegativeInt(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.floor(value);
}

/** 完了レッスン / 合格クイズ / クリアしたステージの数から XP を出す。 */
export function computeXp(input: {
  completedLessons: number;
  passedQuizzes: number;
  clearedStages: number;
  passedReadingQuizzes?: number;
  completedBooks?: number;
}): XpBreakdown {
  const completedLessons = nonNegativeInt(input.completedLessons);
  const passedQuizzes = nonNegativeInt(input.passedQuizzes);
  const clearedStages = nonNegativeInt(input.clearedStages);
  const passedReadingQuizzes = nonNegativeInt(input.passedReadingQuizzes ?? 0);
  const completedBooks = nonNegativeInt(input.completedBooks ?? 0);
  const fromLessons = completedLessons * XP_PER_LESSON;
  const fromQuizzes = passedQuizzes * XP_PER_QUIZ;
  const fromStages = clearedStages * XP_PER_STAGE;
  const fromReadingQuizzes = passedReadingQuizzes * XP_PER_QUIZ;
  const fromBooks = completedBooks * XP_PER_BOOK;
  return {
    completedLessons,
    passedQuizzes,
    clearedStages,
    passedReadingQuizzes,
    completedBooks,
    fromLessons,
    fromQuizzes,
    fromStages,
    fromReadingQuizzes,
    fromBooks,
    total: fromLessons + fromQuizzes + fromStages + fromReadingQuizzes + fromBooks,
  };
}

/**
 * そのレベルに到達するのに必要な累積 XP。`xpForLevel(1) === 0`。
 *
 * `levelFromXp` の逆関数: `levelFromXp(xpForLevel(n)) === n` が全ての n ≥ 1 で成り立つ。
 */
export function xpForLevel(level: number): number {
  const n = Math.max(1, Math.floor(level));
  return (n - 1) * (25 * n + 50);
}

/** 累積 XP からレベルを出す (単調非減少、最低 Lv1)。 */
export function levelFromXp(xp: number): number {
  const total = nonNegativeInt(xp);
  let level = Math.max(1, Math.floor((-25 + Math.sqrt(5625 + 100 * total)) / 50));
  // 平方根の丸めで 1 段ずれることがあるので、境界の実値で詰める。
  while (xpForLevel(level + 1) <= total) level++;
  while (level > 1 && xpForLevel(level) > total) level--;
  return level;
}

/** レベルと、次のレベルまでの進み具合。進捗バー用。 */
export interface LevelProgress {
  level: number;
  /** 現在のレベルに入ってから稼いだ XP。 */
  xpIntoLevel: number;
  /** 現在のレベルから次のレベルまでに必要な XP。 */
  xpToNextLevel: number;
  /** 次のレベルに到達する累積 XP。 */
  nextLevelAt: number;
}

export function levelProgress(xp: number): LevelProgress {
  const total = nonNegativeInt(xp);
  const level = levelFromXp(total);
  const base = xpForLevel(level);
  const nextLevelAt = xpForLevel(level + 1);
  return {
    level,
    xpIntoLevel: total - base,
    xpToNextLevel: nextLevelAt - base,
    nextLevelAt,
  };
}
