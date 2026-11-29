import { appearancePrerequisitesOf } from "./appearances.js";
import { parentSlugOf, type SkillMapStage } from "./evaluate.js";
import { SKILL_MAP_ISLAND_CATEGORIES } from "./islands.js";

/**
 * 選んでいたステージをクリアしたあと、同じコースの線をたどって続きが一意に決まるときだけ返す。
 * 島はカテゴリごとに 1 コース、本土は島以外の全カテゴリで 1 コース (開発スキル) とする。
 * 複製は扇によって親が変わり、分岐では受講者が進む先を選ぶため、どちらも自動では選ばない。
 * すでにクリアした一本道は、フォーカスを保存せずに進んだ場合も案内が追いつくようにたどる。
 */
export function findContinuationStageId(
  stages: readonly SkillMapStage[],
  originId: string,
  clearedStageIds: ReadonlySet<string>,
  canStart: (stageId: string) => boolean,
): string | undefined {
  if (!clearedStageIds.has(originId)) return undefined;
  let origin = stages.find((stage) => stage.id === originId);

  // 教材の親が循環していても、ステージ数を上限に探索を止める。
  for (let step = 0; origin && step < stages.length; step++) {
    const { category, slug } = origin;
    const onIsland = SKILL_MAP_ISLAND_CATEGORIES.has(category);
    const children = stages.filter(
      (stage) =>
        (onIsland
          ? stage.category === category
          : !SKILL_MAP_ISLAND_CATEGORIES.has(stage.category)) &&
        parentSlugOf(stage) === slug &&
        appearancePrerequisitesOf(stage.slug) === undefined,
    );
    const available = children.filter(
      (stage) => !clearedStageIds.has(stage.id) && canStart(stage.id),
    );
    if (available.length > 0) return available.length === 1 ? available[0]?.id : undefined;

    const cleared = children.filter((stage) => clearedStageIds.has(stage.id));
    origin = cleared.length === 1 ? cleared[0] : undefined;
  }
  return undefined;
}
