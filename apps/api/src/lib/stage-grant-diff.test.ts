import { describe, expect, it } from "vitest";

import {
  ancestorGrantRows,
  assignmentAfterDiff,
  groupAncestorGrants,
  parseStageGrantDiff,
  prepareStageGrantDiff,
} from "./stage-grant-diff.js";

const students = new Map([
  ["ada", { role: "student", disabled: false }],
  ["ken", { role: "student", disabled: false }],
  ["old", { role: "student", disabled: true }],
  ["teacher", { role: "admin", disabled: false }],
]);

describe("parseStageGrantDiff", () => {
  it("空白と重複を除き、空なら拒否する", () => {
    const parsed = parseStageGrantDiff({ add: [" ada ", "", "ada"], remove: ["ken"] });
    expect(parsed.ok && parsed.value).toEqual({
      add: ["ada"],
      remove: ["ken"],
    });
    expect(parseStageGrantDiff({}).ok).toBe(false);
    expect(parseStageGrantDiff({ add: [] }).ok).toBe(false);
  });

  it("追加と削除が重なれば拒否し、旧免除入力は空配列のみ受け付ける", () => {
    expect(parseStageGrantDiff({ add: ["ada"], remove: ["ada"] }).ok).toBe(false);
    expect(parseStageGrantDiff({ add: ["ken"], exempt: [], unexempt: [] })).toEqual({
      ok: true,
      value: { add: ["ken"], remove: [] },
    });
  });

  it("文字列の配列でなければ拒否する", () => {
    expect(parseStageGrantDiff({ add: "ada" }).ok).toBe(false);
    expect(parseStageGrantDiff(null).ok).toBe(false);
  });
});

describe("prepareStageGrantDiff", () => {
  it("存在しない人・無効な人の追加を拒否し、管理者の追加を受け付ける", () => {
    expect(prepareStageGrantDiff({ add: ["missing"], remove: [] }, students, new Set()).ok).toBe(
      false,
    );
    expect(prepareStageGrantDiff({ add: ["teacher"], remove: [] }, students, new Set()).ok).toBe(
      true,
    );
    expect(prepareStageGrantDiff({ add: ["old"], remove: [] }, students, new Set()).ok).toBe(false);
  });

  it.each([{ exempt: [""] }, { unexempt: ["ada"] }, { exempt: true }])(
    "空でない旧免除入力 %j を拒否する",
    (legacy) => {
      expect(parseStageGrantDiff({ add: ["ken"], ...legacy })).toEqual({
        ok: false,
        error: "前提の免除は廃止しました",
      });
    },
  );

  it("新しい割り当てを足し、既にある割り当ては書き直さない", () => {
    const result = prepareStageGrantDiff(
      { add: ["ada", "ken"], remove: ["old"] },
      students,
      new Set(["ada", "old"]),
    );
    expect(result.ok && result.value).toEqual({
      added: ["ken"],
      removed: ["old"],
    });
  });

  it("保存後の割り当て集合に差分を反映する", () => {
    const assigned = new Set(["ada", "old"]);
    const result = prepareStageGrantDiff({ add: ["ken"], remove: ["old"] }, students, assigned);
    expect(result).toEqual({ ok: true, value: { added: ["ken"], removed: ["old"] } });
    if (!result.ok) throw new Error(result.error);
    expect(assignmentAfterDiff(assigned, result.value)).toEqual(new Set(["ada", "ken"]));
    expect(assigned).toEqual(new Set(["ada", "old"]));
  });
});

describe("ancestorGrantRows", () => {
  it("既にある祖先の割り当ては足さない", () => {
    expect(ancestorGrantRows(["mid", "root"], ["ada"], new Set(["mid\0ada"]))).toEqual([
      { stageId: "root", profileId: "ada" },
    ]);
    expect(groupAncestorGrants([{ stageId: "root", profileId: "ada" }])).toEqual([
      { stage_id: "root", profile_ids: ["ada"] },
    ]);
  });
});
