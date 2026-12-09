import { levelProgress, type XpBreakdown } from "@stella/shared/skill-map/xp";

/** ストリーク算出のために遡る日数 (今日を含む。 `/api/study-activity/mine` と同じ)。 */
export const STREAK_LOOKBACK_DAYS = 365;

export function skillProfileLevel(xp: XpBreakdown) {
  const progress = levelProgress(xp.total);
  return {
    level: progress.level,
    xp_into_level: progress.xpIntoLevel,
    xp_to_next_level: progress.xpToNextLevel,
    next_level_at: progress.nextLevelAt,
  };
}

export function skillProfileView(
  xp: XpBreakdown,
  streak: { current: number; longest: number; today: string },
  now = new Date(),
) {
  return {
    xp: {
      total: xp.total,
      completed_lessons: xp.completedLessons,
      passed_quizzes: xp.passedQuizzes,
      cleared_stages: xp.clearedStages,
      passed_reading_quizzes: xp.passedReadingQuizzes,
      completed_books: xp.completedBooks,
      from_lessons: xp.fromLessons,
      from_quizzes: xp.fromQuizzes,
      from_stages: xp.fromStages,
      from_reading_quizzes: xp.fromReadingQuizzes,
      from_books: xp.fromBooks,
    },
    level: skillProfileLevel(xp),
    streak,
    generated_at: now.toISOString(),
  };
}

/**
 * 管理者向けの XP。本の中身や冊数は管理者に出さないので、読了した本の分を
 * 合計から除く (合計から冊数を逆算させない)。合計とレベルはこの値から作る。
 */
export function withoutBookXp(xp: XpBreakdown): XpBreakdown {
  return { ...xp, total: xp.total - xp.fromBooks, completedBooks: 0, fromBooks: 0 };
}

/**
 * 管理者のユーザー詳細向け。読了した本の数とその XP を落とし、
 * 合計とレベルも読了の分を除いた XP から作る。
 */
export function adminSkillProfileView(
  xp: XpBreakdown,
  streak: { current: number; longest: number; today: string },
  now = new Date(),
) {
  const view = skillProfileView(withoutBookXp(xp), streak, now);
  const { completed_books: _books, from_books: _fromBooks, ...adminXp } = view.xp;
  return { ...view, xp: adminXp };
}
