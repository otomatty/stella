import type { GroupTimeline, GroupTimelineEvent } from "@stella/shared/groups/types";
import { describe, expect, it } from "vitest";
import {
  applyTimelinePage,
  groupTimelineByDate,
  groupTimelineItems,
  summarizeTimelineReactions,
  timelineDateHeading,
  timelineEventText,
  timelineStageLabels,
  timelineTaskLabel,
  timelineTime,
} from "./group-timeline";

const event: GroupTimelineEvent = {
  key: "task_pass:hikari:task",
  at: Date.parse("2026-11-28T01:00:00Z"),
  kind: "task_pass",
  date: "2026-11-28",
  member: { name: "ひかり", avatarUrl: null, isMe: false },
  stage: { id: "stage", title: "HTML の基礎", color: "indigo", thumbnailPath: null },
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
    ["stage_start", "さんがステージを始めました"],
    ["task_pass", "さんが課題に合格しました"],
    ["stage_clear", "さんがステージを修了しました"],
    ["ahead", "さんが先に進んでいます"],
  ] as const)("%s の節目を表示する", (kind, expected) => {
    expect(timelineEventText({ ...event, kind })).toEqual({ name: "ひかり", action: expected });
  });

  it("本人の行も名前と敬称で表示する", () => {
    expect(
      timelineEventText({
        ...event,
        kind: "stage_start",
        member: { name: "すばる", avatarUrl: null, isMe: true },
      }),
    ).toEqual({ name: "すばる", action: "さんがステージを始めました" });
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
    ).toEqual({
      name: null,
      action: "グループで週の目標を達成しました",
      detail: "課題の合格 20 件 (11月23日からの週)",
    });
  });
  it("まとめた課題の合格は件数を表示する", () => {
    expect(timelineEventText(event, 3)).toEqual({
      name: "ひかり",
      action: "さんが課題に ",
      count: "3 件",
    });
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
  expect(groupTimelineByDate([[event], [older], [next]])).toEqual([
    [event.date, [[event], [next]]],
    [older.date, [[older]]],
  ]);
});

describe("timelineTime", () => {
  const now = Date.parse("2026-11-28T17:05:00Z"); // 日本時間 11月29日 02:05

  it.each([
    ["2026-11-28T17:05:00Z", "0分前"],
    ["2026-11-28T16:06:00Z", "59分前"],
    ["2026-11-28T16:05:00Z", "1時間前"],
    ["2026-11-28T15:00:00Z", "2時間前"],
    ["2026-11-28T14:07:00Z", "昨日 23:07"],
    ["2026-11-27T15:00:00Z", "昨日 00:00"],
    ["2026-11-27T14:59:59Z", "11月27日"],
    ["2026-11-28T17:06:00Z", "0分前"],
  ])("%s の日本時間の相対表記を返す", (at, label) => {
    expect(timelineTime(Date.parse(at), now).label).toBe(label);
  });

  it("日付をまたいでも1時間未満なら分で表示する", () => {
    expect(
      timelineTime(Date.parse("2026-11-28T14:45:00Z"), Date.parse("2026-11-28T15:05:00Z")).label,
    ).toBe("20分前");
  });

  it("機械可読の日付と日本時間の完全な日時を返す", () => {
    expect(timelineTime(event.at, now)).toMatchObject({
      dateTime: "2026-11-28T01:00:00.000Z",
      title: expect.stringContaining("2026年11月28日 10:00:00"),
    });
  });
});

describe("節目の chip", () => {
  const title = "プログラミング基礎 前編 01章 値・型・変数";
  const pass = {
    ...event,
    stage: { id: "chapter-one", title, color: "indigo", thumbnailPath: null },
    task: { id: "chapter-one-task", title: "01章 q03 変数宣言" },
  };

  it("読み込み済みのステージ題名に共通する語を除き、課題の chip に章と課題番号を使う", () => {
    const older = {
      ...pass,
      date: "2026-11-27",
      stage: { ...pass.stage, id: "chapter-two", title: "プログラミング基礎 前編 02章 関数" },
    };
    const labels = timelineStageLabels([pass, { ...pass, stage: null }, older, pass]);
    expect(labels).toEqual(
      new Map([
        ["chapter-one", "01章 値・型・変数"],
        ["chapter-two", "02章 関数"],
      ]),
    );
    expect(timelineTaskLabel(pass, labels.get("chapter-one"), true)).toBe("01章 · q03");
    expect(timelineTaskLabel(pass, labels.get("chapter-one"), false)).toBe("q03");
  });

  it("題名が1種類なら、複数のステージIDや節目に出てきても題名をそのまま使う", () => {
    const labels = timelineStageLabels([
      pass,
      { ...pass, stage: { ...pass.stage, id: "another" } },
      pass,
    ]);
    expect(labels).toEqual(
      new Map([
        ["chapter-one", title],
        ["another", title],
      ]),
    );
    expect(timelineTaskLabel(pass, labels.get("chapter-one"), true)).toBe(
      `${title} · 01章 q03 変数宣言`,
    );
  });

  it("章番号で始まらない課題は題名を使う", () => {
    const labels = timelineStageLabels([event, pass]);
    expect(timelineTaskLabel(event, labels.get("stage"), true)).toBe("HTML の基礎 · 見出しを作る");
    expect(timelineTaskLabel(event, labels.get("stage"), false)).toBe("見出しを作る");
  });
});

describe("groupTimelineItems", () => {
  const next = { ...event, key: "task_pass:hikari:next", at: event.at - 1 };
  const older = { ...next, key: "task_pass:hikari:older", at: event.at - 2 };

  it("連続した合格を新しい順の1行にまとめ、ページ境界の続きも足す", () => {
    const firstPage: GroupTimeline = {
      group: { id: "group", name: "グループ" },
      events: [event, next],
      nextCursor: "next",
    };
    const page = { ...firstPage, events: [older], nextCursor: null };
    expect(groupTimelineItems(firstPage.events)).toEqual([[event, next]]);
    const { events } = applyTimelinePage(firstPage, page, "next");
    expect(groupTimelineItems(events)).toEqual([[event, next, older]]);
  });

  it.each([
    ["同じ表示名の別メンバー", { ...next, key: "task_pass:other:next" }],
    ["別の日", { ...next, date: "2026-11-27" }],
    [
      "別のステージ",
      { ...next, stage: { id: "other", title: "CSS", color: "green", thumbnailPath: null } },
    ],
    ["別の種類", { ...next, kind: "stage_clear" }],
    ["振り返り付き", { ...next, reflection: "見出しの順番を確認した" }],
  ] satisfies [string, GroupTimelineEvent][])("%s の節目では行を分ける", (_, separator) => {
    expect(groupTimelineItems([event, separator, older])).toEqual([[event], [separator], [older]]);
  });

  it("新しい10行は合格をまとめた後に数える", () => {
    const singles = Array.from(
      { length: 10 },
      (_, i): GroupTimelineEvent => ({
        ...event,
        kind: "stage_start",
        key: `stage_start:hikari:stage-${i}`,
      }),
    );
    const rows = groupTimelineItems([event, next, ...singles]);
    expect(rows).toHaveLength(11);
    expect(rows.slice(0, 10).flat()).toEqual([event, next, ...singles.slice(0, 9)]);
  });
});

it("スタンプの合計は絵文字ごとに数え、自分が押した課題が一つでもあれば示す", () => {
  expect(
    summarizeTimelineReactions([
      { ...event, reactions: [{ emoji: "👍", count: 2, mine: false, reactors: [] }] },
      {
        ...event,
        reactions: [
          { emoji: "👍", count: 1, mine: true, reactors: [] },
          { emoji: "👏", count: 1, mine: false, reactors: [] },
        ],
      },
    ]),
  ).toEqual([
    { emoji: "👍", count: 3, mine: true },
    { emoji: "👏", count: 1, mine: false },
  ]);
});
