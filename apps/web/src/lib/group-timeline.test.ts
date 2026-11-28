import type { GroupTimeline, GroupTimelineEvent } from "@stella/shared/groups/types";
import { describe, expect, it } from "vitest";
import {
  groupTimelineByDate,
  mergeTimelineFirstPage,
  timelineDateHeading,
  timelineEventText,
} from "./group-timeline";

const event: GroupTimelineEvent = {
  key: "event",
  kind: "task_pass",
  date: "2026-11-28",
  member: { name: "ひかり", isMe: false },
  stage: { id: "stage", title: "HTML の基礎" },
  task: { id: "task", title: "見出しを作る" },
  goal: null,
  reflection: null,
  reactions: [],
};

describe("mergeTimelineFirstPage", () => {
  const older = { ...event, key: "older", date: "2026-11-27" };
  const updated = {
    ...event,
    reflection: "見出しの順番を見直しました",
    reactions: [{ emoji: "👍", count: 1, mine: false, names: ["すばる"] }],
  };
  const newest = { ...event, key: "newest" };
  const firstPage: GroupTimeline = {
    group: { id: "group", name: "グループ" },
    events: [newest, updated],
    nextCursor: "refreshed-cursor",
  };

  it("1 ページ目だけを表示しているときは一覧とカーソルを置き換える", () => {
    const previous = { ...firstPage, events: [event, older], nextCursor: "original-cursor" };
    expect(mergeTimelineFirstPage(previous, firstPage, false)).toEqual(firstPage);
  });

  it.each(["loaded-cursor", null])(
    "追加ページがあるときは新しい行を先頭に足し、同じ key の行を更新し、カーソル %s を保つ",
    (nextCursor) => {
      const previous = { ...firstPage, events: [event, older], nextCursor };
      expect(mergeTimelineFirstPage(previous, firstPage, true)).toEqual({
        ...firstPage,
        events: [newest, updated, older],
        nextCursor,
      });
    },
  );
});

describe("timelineEventText", () => {
  it.each([
    ["stage_start", "ひかりさんが「HTML の基礎」を始めました"],
    ["task_pass", "ひかりさんが「HTML の基礎」の課題「見出しを作る」に合格しました"],
    ["stage_clear", "ひかりさんが「HTML の基礎」を修了しました 🎉"],
    ["ahead", "ひかりさんが先に進んでいます"],
  ] as const)("%s の節目を表示する", (kind, expected) => {
    expect(timelineEventText({ ...event, kind })).toBe(expected);
  });

  it("本人の行では「さん」のあとに「(あなた)」を入れる", () => {
    expect(
      timelineEventText({ ...event, kind: "stage_start", member: { name: "すばる", isMe: true } }),
    ).toBe("すばるさん (あなた) が「HTML の基礎」を始めました");
  });

  it("過去の週次目標の達成では週の開始日と目標件数を表示する", () => {
    expect(
      timelineEventText({
        ...event,
        kind: "goal_achieved",
        date: "2026-11-29",
        member: null,
        goal: { weekStart: "2026-11-23", count: 21, target: 20 },
        stage: null,
        task: null,
      }),
    ).toBe("グループで 11月23日 (月) からの週の目標「課題の合格 20 件」を達成しました 🎉");
  });
});

describe("timelineDateHeading", () => {
  const now = new Date("2026-12-31T15:00:00Z");

  it.each([
    ["2027-01-01", "今日"],
    ["2026-12-31", "昨日"],
    ["2026-11-08", "11月8日"],
  ])("日本時間の日付 %s を表示する", (date, label) => {
    expect(timelineDateHeading(date, now)).toBe(label);
  });
});

it("日付は降順にし、同じ日では API の並びを保つ", () => {
  const older = { ...event, key: "older", date: "2026-11-27" };
  const next = { ...event, key: "next" };
  expect(groupTimelineByDate([event, older, next])).toEqual([
    [event.date, [event, next]],
    [older.date, [older]],
  ]);
});
