import type { GroupTimeline, GroupTimelineEvent } from "@stella/shared/groups/types";
import { describe, expect, it } from "vitest";
import {
  groupTimelineByDate,
  applyTimelinePage,
  timelineDateHeading,
  timelineEventText,
} from "./group-timeline";

const event: GroupTimelineEvent = {
  key: "event",
  kind: "task_pass",
  date: "2026-11-28",
  member: { name: "ひかり", avatarUrl: null, isMe: false },
  stage: { id: "stage", title: "HTML の基礎" },
  task: { id: "task", title: "見出しを作る" },
  goal: null,
  reflection: null,
  reactions: [],
};

describe("applyTimelinePage", () => {
  const older = { ...event, key: "older", date: "2026-11-27" };
  const updated = {
    ...event,
    reflection: "見出しの順番を見直しました",
    reactions: [
      { emoji: "👍", count: 1, mine: false, reactors: [{ name: "すばる", avatarUrl: null }] },
    ],
  };
  const newest = { ...event, key: "newest" };
  const firstPage: GroupTimeline = {
    group: { id: "group", name: "グループ" },
    events: [newest, updated],
    nextCursor: "refreshed-cursor",
  };

  it.each(["original-cursor", "loaded-cursor", null])(
    "先頭ページの取得で、以前のカーソル %s と消えた節目を置き換える",
    (nextCursor) => {
      const hidden = { ...older, reflection: "非表示にした振り返り" };
      const previous = { ...firstPage, events: [event, hidden], nextCursor };
      expect(applyTimelinePage(previous, firstPage)).toEqual(firstPage);
    },
  );

  it("続きのページでは重複を除いて節目を追加する", () => {
    const nextPage = { ...firstPage, events: [updated, older], nextCursor: null };
    expect(applyTimelinePage(firstPage, nextPage, firstPage.nextCursor ?? undefined)).toEqual({
      ...nextPage,
      events: [newest, updated, older],
    });
  });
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
      timelineEventText({
        ...event,
        kind: "stage_start",
        member: { name: "すばる", avatarUrl: null, isMe: true },
      }),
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
