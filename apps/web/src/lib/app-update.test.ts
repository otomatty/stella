import { describe, expect, it, vi } from "vitest";
import {
  AUTO_RELOAD_GUARD_MS,
  CHECK_INTERVAL_MS,
  CHECK_MIN_INTERVAL_MS,
  canAutoReload,
  currentEntryFrom,
  hasNewBuild,
  parseBuildInfo,
  shouldCheck,
} from "./app-update";

const build = { version: "1.4.0", commit: "abc1234", entry: "/assets/index-new.js" };

describe("parseBuildInfo", () => {
  it("版・コミット・入口の文字列を読み、コミットが取れないビルドも受け付ける", () => {
    expect(parseBuildInfo(build)).toEqual(build);
    expect(parseBuildInfo({ ...build, commit: "", extra: true })).toEqual({ ...build, commit: "" });
  });

  it.each(
    [
      null,
      undefined,
      [],
      "<!doctype html>",
      123,
      {},
      { version: "1.4.0", entry: build.entry },
      { version: "1.4.0", commit: "" },
      { commit: "", entry: build.entry },
      { ...build, version: 14 },
      { ...build, commit: null },
      { ...build, entry: [] },
    ].map((value) => ({ value })),
  )("形が違う応答 $value は採用しない", ({ value }) => {
    expect(parseBuildInfo(value)).toBeNull();
  });
});

describe("currentEntryFrom", () => {
  function documentWith(src: string | null, baseURI = "https://stella.example.test/") {
    const querySelector = vi.fn(() => (src === null ? null : { getAttribute: () => src }));
    return { doc: { querySelector, baseURI } as unknown as Document, querySelector };
  }

  it("src を持つ module script だけを探し、pathname を返す", () => {
    const { doc, querySelector } = documentWith("/assets/index-old.js?cache=1#entry");
    expect(currentEntryFrom(doc)).toBe("/assets/index-old.js");
    expect(querySelector).toHaveBeenCalledWith('script[type="module"][src]');
  });

  it.each([
    [
      "https://stella.example.test/assets/index-old.js",
      "https://stella.example.test/",
      "/assets/index-old.js",
    ],
    [
      "./assets/index-old.js",
      "https://stella.example.test/training/",
      "/training/assets/index-old.js",
    ],
    [null, "https://stella.example.test/", null],
    ["", "https://stella.example.test/", null],
    ["http://[", "https://stella.example.test/", null],
  ])("src %s と基準 URL %s から %s を返す", (src, baseURI, expected) => {
    expect(currentEntryFrom(documentWith(src, baseURI).doc)).toBe(expected);
  });
});

describe("hasNewBuild", () => {
  it("入口が変わったときだけ新しい版とする", () => {
    expect(hasNewBuild("/assets/index-old.js", build)).toBe(true);
    expect(hasNewBuild(build.entry, { ...build, version: "2.0.0", commit: "def5678" })).toBe(false);
  });

  it("どちらかが不明なら更新を案内しない", () => {
    expect(hasNewBuild(null, build)).toBe(false);
    expect(hasNewBuild(build.entry, null)).toBe(false);
    expect(hasNewBuild(null, null)).toBe(false);
  });
});

describe("確認の間引き", () => {
  it("初回と強制確認は待たず、通常は前回から 5 分空ける", () => {
    expect(CHECK_MIN_INTERVAL_MS).toBe(5 * 60_000);
    expect(CHECK_INTERVAL_MS).toBe(30 * 60_000);
    expect(shouldCheck(0, null)).toBe(true);
    expect(shouldCheck(CHECK_MIN_INTERVAL_MS - 1, 0)).toBe(false);
    expect(shouldCheck(CHECK_MIN_INTERVAL_MS, 0)).toBe(true);
    expect(shouldCheck(100, 100, true)).toBe(true);
    expect(shouldCheck(99, 100)).toBe(false);
  });
});

describe("自動再読み込みの連発防止", () => {
  it("未実行なら許し、実行後は 1 分待つ", () => {
    expect(AUTO_RELOAD_GUARD_MS).toBe(60_000);
    expect(canAutoReload(0, null)).toBe(true);
    expect(canAutoReload(AUTO_RELOAD_GUARD_MS - 1, 0)).toBe(false);
    expect(canAutoReload(AUTO_RELOAD_GUARD_MS, 0)).toBe(true);
    expect(canAutoReload(99, 100)).toBe(false);
  });

  it("壊れた保存値は未実行として扱う", () => {
    expect(canAutoReload(100, Number.NaN)).toBe(true);
    expect(canAutoReload(100, Infinity)).toBe(true);
  });
});
