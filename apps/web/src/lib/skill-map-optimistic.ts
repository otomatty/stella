import type { SkillMapMine, SkillMapStageNode } from "./skill-map-api";

/**
 * 導出された現在地は直近の進捗で動く。「続きから」を押した時点で確定すると、
 * クリア後にそのステージの続きを優先でき、別の続きの名指しも外れる。
 */
export function shouldSaveFocus({
  node,
  activeStageId,
  activeStageSource,
}: {
  node: SkillMapStageNode | undefined;
  activeStageId: string | null;
  activeStageSource: SkillMapMine["active_stage_source"] | undefined;
}): boolean {
  return (
    node?.visibility === "full" &&
    node.enrolled === true &&
    (node.state === "unlocked" || node.state === "active") &&
    (node.id !== activeStageId || activeStageSource === "derived")
  );
}

/** 保存を待つ間、地図上の現在地と受講登録を表示に反映する。 */
export function optimisticActiveStage(
  map: SkillMapMine | null,
  stageId: string | null,
): SkillMapMine | null {
  if (!map) return map;
  if (
    stageId !== null &&
    !map.stages.some(
      (node) =>
        node.id === stageId &&
        node.visibility === "full" &&
        (node.state === "unlocked" || node.state === "active"),
    )
  ) {
    return map;
  }

  return {
    ...map,
    active_stage_id: stageId,
    active_stage_source: "chosen",
    continuation_stage_id: null,
    stages: map.stages.map((node) => {
      if (node.id === stageId) return { ...node, state: "active", enrolled: true };
      if (node.state === "active") return { ...node, state: "unlocked" };
      return node;
    }),
  };
}
