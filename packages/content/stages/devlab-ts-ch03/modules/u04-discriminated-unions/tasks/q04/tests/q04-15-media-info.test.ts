// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { mediaInfo, type Media, largeMedia } from "../src/q04-15-media-info";
test("問15 mediaInfo", () => {
  expectTypeOf<Media>().toEqualTypeOf<
    { type: "image"; width: number; height: number } | { type: "video"; seconds: number }
  >();
  expect(mediaInfo({ type: "image", width: 100, height: 200 })).toBe("画像 100×200");
  expect(mediaInfo({ type: "video", seconds: 90 })).toBe("動画 90秒");
  expectTypeOf(mediaInfo).parameters.toEqualTypeOf<[Media]>();
  expectTypeOf(mediaInfo).returns.toEqualTypeOf<string>();
});

test("largeMedia の確認", () => {
  expect(
    largeMedia(
      [
        { type: "image", width: 3, height: 4 },
        { type: "video", seconds: 8 },
        { type: "image", width: 3, height: 3 },
        { type: "video", seconds: 10 },
      ],
      12,
      10,
    ),
  ).toStrictEqual(["画像 3×4", "動画 10秒"]);
  expect(largeMedia([], 0, 0)).toStrictEqual([]);
  expectTypeOf(largeMedia).toEqualTypeOf<
    (list: readonly Media[], minimumArea: number, minimumSeconds: number) => string[]
  >();
});
