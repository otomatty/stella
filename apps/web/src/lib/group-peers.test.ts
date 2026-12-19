import { describe, expect, it } from "vitest";

import {
  collapsedPeerMembers,
  peerHiddenBubble,
  peerNow,
  peerStageBubble,
  peerStageShortLabels,
  recentTier,
  stripSharedTitlePrefix,
} from "./group-peers";

describe("collapsedPeerMembers", () => {
  const members = (count: number, myNumber?: number) =>
    Array.from({ length: count }, (_, index) => ({
      number: index + 1,
      isMe: index + 1 === myNumber,
    }));

  it.each([7, 8, 9, 10])("%i 人なら全員を元の順で表示する", (count) => {
    const peers = members(count, count);
    expect(collapsedPeerMembers(peers)).toEqual({ visible: peers, hiddenCount: 0 });
  });

  it("本人が先頭10人にいればその順を変えない", () => {
    const peers = members(12, 10);
    expect(collapsedPeerMembers(peers)).toEqual({ visible: peers.slice(0, 10), hiddenCount: 2 });
  });

  it("本人が11人目以降なら8人目に差し込み、元の10人目を落とす", () => {
    const peers = members(13, 12);
    expect(collapsedPeerMembers(peers)).toEqual({
      visible: [...peers.slice(0, 7), peers[11], ...peers.slice(7, 9)],
      hiddenCount: 3,
    });
  });

  it("本人がいなければ先頭の10人を表示する", () => {
    const peers = members(11);
    expect(collapsedPeerMembers(peers)).toEqual({ visible: peers.slice(0, 10), hiddenCount: 1 });
  });

  it("指定した上限と閾値を使う", () => {
    const peers = members(5, 4);
    expect(collapsedPeerMembers(peers, { limit: 2, threshold: 5 })).toEqual({
      visible: peers,
      hiddenCount: 0,
    });
    expect(collapsedPeerMembers(peers, { limit: 2, threshold: 4 })).toEqual({
      visible: [peers[0], peers[3]],
      hiddenCount: 3,
    });
  });
});

const stage = (title: string, percent: number, cleared = false) => ({ title, percent, cleared });

describe("peerNow", () => {
  const stages = [
    stage("00章 導入", 100, true),
    stage("06章 クラス", 0),
    stage("07章 継承", 45),
    stage("08章 応用", 10),
  ];

  it("並び順で最初の、修了でなく進んでいるステージを割合なしで出す", () => {
    expect(peerNow(stages, true, true)).toEqual({ kind: "stage", title: "07章 継承" });
  });

  it("進んでいるステージが無く先に進んでいれば題名を伏せる", () => {
    expect(peerNow([stage("06章 クラス", 0)], true, true)).toEqual({ kind: "ahead" });
  });

  it("まだ始めていなければ最初のステージを出す", () => {
    expect(peerNow([stage("00章", 0), stage("01章", 0)], false, true)).toEqual({
      kind: "stage",
      title: "00章",
    });
  });

  it("修了したステージの次があれば、修了ではなく次のステージを出す", () => {
    expect(peerNow([stage("00章", 100, true), stage("01章", 0)], false, false)).toEqual({
      kind: "stage",
      title: "01章",
    });
  });

  it("途中に未修了があり後ろに続きが無ければ、並び順で最初の未修了を出す", () => {
    expect(
      peerNow([stage("00章", 100, true), stage("01章", 0), stage("02章", 100, true)], false, false),
    ).toEqual({ kind: "stage", title: "01章" });
  });

  it("見えるステージをすべて修了し、見えないステージがあれば題名を伏せる", () => {
    expect(peerNow([stage("00章", 100, true), stage("01章", 100, true)], false, true)).toEqual({
      kind: "ahead",
    });
  });

  it("グループのステージをすべて修了したら「まで修了」と出す", () => {
    expect(peerNow([stage("00章", 100, true), stage("01章", 100, true)], false, false)).toEqual({
      kind: "done",
      label: "✓ 01章まで修了",
    });
  });

  it("ステージが無ければ何も出さない", () => {
    expect(peerNow([], false, false)).toEqual({ kind: "empty" });
  });
});

describe("peerStageShortLabels", () => {
  it("題名がすべて章番号を含むときはその数字にする", () => {
    expect(
      peerStageShortLabels(["開発ラボG 第1部 00章 導入", "開発ラボG 第1部 06章 クラス"]),
    ).toEqual(["00", "06"]);
  });

  it("1 つでも章番号が無ければ並び順の番号にする", () => {
    expect(peerStageShortLabels(["06章 クラス", "確認A"])).toEqual(["1", "2"]);
  });

  it("3 桁の数字に続く章は 2 桁の章番号にしない", () => {
    expect(peerStageShortLabels(["100章", "06章"])).toEqual(["1", "2"]);
  });
});

describe("stripSharedTitlePrefix", () => {
  it("共通する先頭の語を除く", () => {
    expect(
      stripSharedTitlePrefix(["開発ラボG 第1部 06章 クラス", "開発ラボG 第1部 07章 継承"]),
    ).toEqual(["06章 クラス", "07章 継承"]);
  });

  it("共通部分が無ければ題名のまま", () => {
    expect(stripSharedTitlePrefix(["A  B", "C D"])).toEqual(["A  B", "C D"]);
  });

  it("1 件のときは題名のまま", () => {
    expect(stripSharedTitlePrefix(["開発ラボG 第1部 06章 クラス"])).toEqual([
      "開発ラボG 第1部 06章 クラス",
    ]);
  });

  it("除くと空になる題名があるときは除かない", () => {
    expect(stripSharedTitlePrefix(["Intro", "Intro"])).toEqual(["Intro", "Intro"]);
    expect(stripSharedTitlePrefix(["開発ラボG 第1部", "開発ラボG 第1部 06章"])).toEqual([
      "第1部",
      "第1部 06章",
    ]);
  });
});

describe("吹き出し", () => {
  it("修了は割合の代わりに修了と読む", () => {
    expect(peerStageBubble(stage("06章 クラス", 100, true))).toBe("06章 クラス 修了");
    expect(peerStageBubble(stage("06章 クラス", 45))).toBe("06章 クラス 45%");
  });

  it("進んだ割合を修了と受講中の吹き出しに足す", () => {
    expect(peerStageBubble({ ...stage("06章", 100, true), percentDayAgo: 70 })).toBe(
      "06章 修了（24時間で +30%）",
    );
    expect(peerStageBubble({ ...stage("06章", 50), percentDayAgo: 35 })).toBe(
      "06章 50%（24時間で +15%）",
    );
    expect(peerStageBubble({ ...stage("06章", 50), percentDayAgo: 50 })).toBe("06章 50%");
  });

  it("その先は題名を出さない", () => {
    expect(peerHiddenBubble(false)).toBe("まだ開いていないステージ");
    expect(peerHiddenBubble(true)).toBe("先に進んでいます");
  });
});

describe("recentTier", () => {
  const recent = (lessons: number, problems = 0, tasks = 0) => ({ lessons, problems, tasks });

  it("null と undefined は段階 0", () => {
    expect(recentTier(null)).toBe(0);
    expect(recentTier(undefined)).toBe(0);
  });

  it.each([
    [0, 0],
    [49, 0],
    [50, 1],
    [99, 1],
    [100, 2],
    [149, 2],
    [150, 3],
    [500, 3],
  ] as const)("合計 %i 件は段階 %i", (total, tier) => {
    expect(recentTier(recent(total))).toBe(tier);
  });

  it("レッスン・問題・課題の合計で段階を決める", () => {
    expect(recentTier(recent(20, 20, 9))).toBe(0);
    expect(recentTier(recent(20, 20, 10))).toBe(1);
    expect(recentTier(recent(40, 40, 19))).toBe(1);
    expect(recentTier(recent(40, 40, 20))).toBe(2);
    expect(recentTier(recent(50, 50, 49))).toBe(2);
    expect(recentTier(recent(50, 50, 50))).toBe(3);
  });
});
