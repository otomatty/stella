import { isSelectableVisibility } from "@stella/shared/skill-map/evaluate";

import type { Db } from "../db/client.js";
import { evaluateSkillMapFor } from "../routes/skill-map.js";
import { canStudyAsLearner, type Caller } from "./authz.js";
import {
  loadPlacementTaskAttempts,
  placementAllowed,
  type PlacementTaskAttempt,
} from "./placement.js";
import { loadSkillMapSource } from "./skill-map-data.js";

/**
 * 進行中の受験のうち、いまも受けられるものだけを返す。
 * `GET /api/placement/:stageId` と同じ条件で、スキルマップを評価し直して確かめる:
 * 受講者として学べる・対象のステージが飛び級テストの対象で、見えていて、ロック中・
 * 課題のステージが受講者のスキルマップにある。受験の記録だけで配布や提出を許さない。
 */
export async function loadLivePlacementTaskAttempts(
  db: Db,
  caller: Caller,
  task: { id: string; stageId: string; variantOf: string | null },
): Promise<PlacementTaskAttempt[]> {
  const attempts = await loadPlacementTaskAttempts(db, caller.id, task);
  if (!attempts.length || !canStudyAsLearner(caller.role)) return [];
  const source = await loadSkillMapSource(db, caller, { showAllIslands: false });
  if (!source.stages.some(({ id }) => id === task.stageId)) return [];
  const result = evaluateSkillMapFor(source);
  return attempts.filter(({ stageId }) => {
    const stage = source.stages.find(({ id }) => id === stageId);
    return (
      !!stage &&
      placementAllowed(stage.category) &&
      isSelectableVisibility(result.visibility.get(stageId) ?? "hidden") &&
      result.states.get(stageId) === "locked"
    );
  });
}
