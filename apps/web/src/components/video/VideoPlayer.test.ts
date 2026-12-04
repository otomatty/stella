import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { VideoPlayer } from "./VideoPlayer";

describe("動画プレイヤー", () => {
  it("渡された動画・ポスター・字幕の URL と再生速度の選択欄を表示する", () => {
    const html = renderToStaticMarkup(
      createElement(VideoPlayer, {
        src: "/tutorials/start.mp4",
        poster: "/tutorials/start.jpg",
        captions: "/tutorials/start.vtt",
      }),
    );

    expect(html).toContain('aria-label="動画ビューア"');
    expect(html).toMatch(/<video[^>]+src="\/tutorials\/start\.mp4"/);
    expect(html).toMatch(/<video[^>]+poster="\/tutorials\/start\.jpg"/);
    expect(html).toMatch(/<track[^>]+src="\/tutorials\/start\.vtt"/);
    expect(html).toMatch(/<select[^>]+aria-label="再生速度"/);
    const speeds = Array.from(html.matchAll(/<option[^>]+value="([^"]+)"/g), ([, value]) => value);
    expect(speeds).toEqual(["0.75", "1", "1.25", "1.5", "2"]);
  });

  it("オーバーレイがあるときは操作バーの再生ボタンだけを表示する", () => {
    const src = "/tutorials/start.mp4";
    const withoutOverlay = renderToStaticMarkup(createElement(VideoPlayer, { src }));
    const withOverlay = renderToStaticMarkup(
      createElement(VideoPlayer, {
        src,
        overlay: createElement("div", null, "動画の案内"),
      }),
    );

    expect(withoutOverlay.match(/<button[^>]+aria-label="再生"/g)).toHaveLength(2);
    expect(withOverlay).toContain("動画の案内");
    expect(withOverlay.match(/<button[^>]+aria-label="再生"/g)).toHaveLength(1);
  });
});
