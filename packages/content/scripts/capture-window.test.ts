import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { link, rename } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  assertCaptureDestination,
  buildCaptureFilter,
  buildFfmpegArgs,
  buildFfprobeArgs,
  captureFailure,
  captureMetadata,
  capturePaths,
  captureProcessOptions,
  escapeFilterValue,
  hasGfxcapture,
  parseCaptureArgs,
  saveCapturePair,
} from "./capture-window";

describe("メディアと JSON の保存", () => {
  it.each([false, true])("force=%s: 両方の保存が終わったら新しい一組になる", async (force) => {
    const dir = mkdtempSync(join(tmpdir(), "capture-pair-"));
    try {
      const source = { media: join(dir, "new.png"), json: join(dir, "new.json") };
      const destination = { media: join(dir, "out.png"), json: join(dir, "out.json") };
      for (const key of ["media", "json"] as const) {
        writeFileSync(source[key], `new ${key}`);
        if (force) writeFileSync(destination[key], `old ${key}`);
      }
      await saveCapturePair(source, destination, force);
      for (const key of ["media", "json"] as const)
        expect(readFileSync(destination[key], "utf8")).toBe(`new ${key}`);
      expect(readdirSync(dir).some((name) => name.startsWith(".capture"))).toBe(false);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
  it.each([false, true].flatMap((force) => [1, 2].map((failAt) => ({ force, failAt }))))(
    "$force: $failAt 番目の公開に失敗したら元へ戻す",
    async ({ force, failAt }) => {
      const dir = mkdtempSync(join(tmpdir(), "capture-rollback-"));
      try {
        const source = { media: join(dir, "new.png"), json: join(dir, "new.json") };
        const destination = { media: join(dir, "out.png"), json: join(dir, "out.json") };
        for (const key of ["media", "json"] as const) {
          writeFileSync(source[key], `new ${key}`);
          if (force) writeFileSync(destination[key], `old ${key}`);
        }
        let calls = 0;
        await expect(
          saveCapturePair(source, destination, force, {
            rename,
            link: async (from, to) => {
              if (++calls === failAt) throw new Error("保存失敗");
              await link(from, to);
            },
          }),
        ).rejects.toThrow("保存失敗");
        for (const key of ["media", "json"] as const) {
          if (force) expect(readFileSync(destination[key], "utf8")).toBe(`old ${key}`);
          else expect(existsSync(destination[key])).toBe(false);
        }
        expect(readdirSync(dir).some((name) => name.startsWith(".capture"))).toBe(false);
      } finally {
        rmSync(dir, { recursive: true, force: true });
      }
    },
  );
  it("撮影中に別の JSON が保存されても、それを消さず今回のメディアだけ取り消す", async () => {
    const dir = mkdtempSync(join(tmpdir(), "capture-exclusive-"));
    try {
      const source = { media: join(dir, "new.png"), json: join(dir, "new.json") };
      const destination = { media: join(dir, "out.png"), json: join(dir, "out.json") };
      writeFileSync(source.media, "new media");
      writeFileSync(source.json, "new json");
      writeFileSync(destination.json, "other json");
      await expect(saveCapturePair(source, destination, false)).rejects.toThrow();
      expect(existsSync(destination.media)).toBe(false);
      expect(readFileSync(destination.json, "utf8")).toBe("other json");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
  it("2つ目の退避に失敗しても、先に退避したメディアを戻す", async () => {
    const dir = mkdtempSync(join(tmpdir(), "capture-backup-"));
    try {
      const source = { media: join(dir, "new.png"), json: join(dir, "new.json") };
      const destination = { media: join(dir, "out.png"), json: join(dir, "out.json") };
      writeFileSync(destination.media, "old media");
      writeFileSync(destination.json, "old json");
      await expect(
        saveCapturePair(source, destination, true, {
          link,
          rename: async (from, to) => {
            if (from === destination.json) throw new Error("退避失敗");
            await rename(from, to);
          },
        }),
      ).rejects.toThrow("退避失敗");
      expect(readFileSync(destination.media, "utf8")).toBe("old media");
      expect(readFileSync(destination.json, "utf8")).toBe("old json");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

function capture(extra: string[] = []) {
  const result = parseCaptureArgs([
    "--app",
    "claude",
    "--out",
    "claude-desktop/new-chat",
    ...extra,
  ]);
  if (result.list) throw new Error("撮影の指定ではありません");
  return result;
}

describe("撮影引数", () => {
  it("先頭の -- と静止画の既定値", () => {
    expect(parseCaptureArgs(["--", "--app", "claude", "--out", "claude-desktop/new-chat"])).toEqual(
      {
        list: false,
        exe: "claude.exe",
        out: "claude-desktop/new-chat",
        title: undefined,
        seconds: undefined,
        delay: 0,
        crop: [0, 0, 0, 0],
        cursor: false,
        force: false,
      },
    );
    expect(parseCaptureArgs(["--list"])).toEqual({ list: true });
  });

  it.each([
    ["claude", "claude.exe"],
    ["chrome", "chrome.exe"],
    ["vscode", "Code.exe"],
    ["edge", "msedge.exe"],
    ["terminal", "WindowsTerminal.exe"],
    ["custom", "custom.exe"],
    ["CUSTOM.EXE", "CUSTOM.EXE"],
    ["constructor", "constructor.exe"],
  ])("アプリ %s を %s にする", (app, exe) => {
    expect(parseCaptureArgs(["--app", app, "--out", "other/test"])).toMatchObject({ exe });
  });

  it("動画とカーソルの明示指定・境界値", () => {
    expect(capture(["--seconds", "0.5"])).toMatchObject({ cursor: true, seconds: 0.5 });
    expect(capture(["--seconds", "120", "--no-cursor"])).toMatchObject({ cursor: false });
    expect(capture(["--cursor", "--delay", "2.5", "--crop", "0,88,2,4", "--force"])).toMatchObject({
      cursor: true,
      delay: 2.5,
      crop: [0, 88, 2, 4],
      force: true,
    });
  });

  it.each([
    [],
    ["--app", "claude"],
    ["--out", "other/test"],
    ["--app", "C:\\app.exe", "--out", "other/test"],
    ["--list", "--force"],
    ["--unknown"],
    ...["../test", "web/test", "vscode/test", "Upper/test", "a/b/c", "a\\b", "a/b.png"].map(
      (out) => ["--app", "claude", "--out", out],
    ),
  ])("不正な指定を拒む: %j", (...args) => {
    expect(() => parseCaptureArgs(args)).toThrow();
  });

  it.each([
    ["--seconds", "0.49"],
    ["--seconds", "120.1"],
    ["--seconds", "NaN"],
    ["--seconds", "Infinity"],
    ["--seconds", "0x10"],
    ["--seconds", " "],
    ["--delay", "-1"],
    ["--delay", "Infinity"],
    ["--seconds"],
    ["--crop", "1,2,3"],
    ["--crop", "1,-2,3,4"],
    ["--crop", "0,1.5,0,0"],
    ["--crop", "0,2147483648,0,0"],
    ["--cursor", "--no-cursor"],
    ["--force", "--force"],
    ["--app", "chrome"],
    ["--title", "a\0b"],
    ["--browser-tab", "Claude"],
    ["--browser-address", "claude.ai"],
    ["--browser-tab", "x".repeat(21), "--browser-address", "claude.ai"],
    ["--browser-tab", "Claude", "--browser-address", "x".repeat(71)],
    ["--browser-tab", "a\nb", "--browser-address", "claude.ai"],
  ])("撮影の不正なオプションを拒む: %j", (...args) => {
    expect(() => capture(args)).toThrow();
  });
});

describe("ffmpeg に渡す値と引数", () => {
  it("静止画は15秒、動画は撮影秒数に15秒を足して強制終了する", () => {
    expect(captureProcessOptions(capture())).toMatchObject({
      timeout: 15000,
      killSignal: "SIGKILL",
    });
    expect(captureProcessOptions(capture(["--seconds", "12"])).timeout).toBe(27000);
    expect(captureProcessOptions(capture(["--seconds", "0.5"])).timeout).toBe(15500);
  });

  it("時間切れでは撮る窓を前面に出すよう案内する", () => {
    expect(captureFailure({ killed: true, signal: "SIGKILL", stderr: "" })).toBe(
      "窓がほかの窓に隠れていると描画が止まり、撮れないことがあります。撮る窓を前面に出してから撮り直してください",
    );
  });

  it("出力しない子プロセスも時間切れで終了し、撮り直しの案内になる", async () => {
    const error = await promisify(execFile)(
      process.execPath,
      ["-e", "setInterval(() => {}, 1000)"],
      {
        ...captureProcessOptions(capture()),
        timeout: 100,
      },
    ).catch((error: unknown) => error);
    expect(captureFailure(error)).toContain("撮る窓を前面に出してから撮り直してください");
  });

  it.each([
    ["plain", "plain"],
    ["'", String.raw`\\\'`],
    ["\\", String.raw`\\\\`],
    [":", String.raw`\\:`],
    [",", String.raw`\,`],
    [";", String.raw`\;`],
    ["[x]", String.raw`\[x\]`],
    [" a ", String.raw`\\ a\\ `],
    [String.raw`O'Brien: \work, [a];`, String.raw`O\\\'Brien\\:\\ \\\\work\,\\ \[a\]\;`],
  ])("フィルターの2層をエスケープする: %s", (input, escaped) => {
    expect(escapeFilterValue(input)).toBe(escaped);
  });

  it("実行ファイルの正規表現は完全一致で、記号を文字として渡す", () => {
    const options = capture();
    options.exe = "app[1]+(test).exe";
    expect(buildCaptureFilter(options)).toContain(
      String.raw`window_exe=(?i)^app\\\\\[1\\\\\]\\\\+\\\\(test\\\\)\\\\.exe$`,
    );
  });

  it("静止画は1コマだけ、タイトルは1つのフィルター引数の中に収める", () => {
    const title = String.raw`Claude: O'Brien, [work];\path`;
    const options = capture(["--title", title]);
    const args = buildFfmpegArgs(options, "C:\\素材\\image.png");
    expect(args.slice(0, 8)).toEqual([
      "-hide_banner",
      "-loglevel",
      "error",
      "-nostdin",
      "-n",
      "-f",
      "lavfi",
      "-i",
    ]);
    expect(args[8]).toBe(buildCaptureFilter(options));
    expect(args[8]).toContain(`window_title=${escapeFilterValue(title)}:`);
    expect(args[8]).toContain("capture_cursor=0:max_framerate=30");
    expect(args[8]).toContain(",hwdownload,format=bgra");
    expect(args.slice(9)).toEqual(["-frames:v", "1", "-update", "1", "C:\\素材\\image.png"]);
  });

  it("動画は30fps・偶数の大きさ・既存収録と同じ H.264 設定", () => {
    const options = capture(["--seconds", "12", "--crop", "0,88,0,0", "--force"]);
    const args = buildFfmpegArgs(options, "out.mp4");
    expect(args).toContain("-y");
    expect(args[8]).toContain(
      "capture_cursor=1:max_framerate=30:crop_left=0:crop_top=88:crop_right=0:crop_bottom=0",
    );
    expect(args.slice(9)).toEqual([
      "-t",
      "12",
      "-an",
      "-vf",
      "fps=30,crop=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p",
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "24",
      "-tune",
      "stillimage",
      "-movflags",
      "+faststart",
      "out.mp4",
    ]);
  });
});

describe("出力と付帯情報", () => {
  it("タブ名は20字まで保持する", () => {
    for (const tab of ["Claude", "x".repeat(20)]) {
      expect(capture(["--browser-tab", tab, "--browser-address", "claude.ai"]).browser).toEqual({
        tab,
        address: "claude.ai",
      });
    }
  });
  const probe = JSON.stringify({ streams: [{ width: 1920, height: 1140, duration: "12.034" }] });
  it("静止画には空の regions と実測サイズを書き、動画の項目は書かない", () => {
    expect(capturePaths(capture())).toEqual({
      media: "shots/claude-desktop/new-chat.png",
      json: "shots/claude-desktop/new-chat.json",
    });
    expect(captureMetadata(capture(), probe)).toEqual({
      source: "capture:claude.exe",
      width: 1920,
      height: 1140,
      regions: {},
    });
  });
  it("動画の長さは指定秒数ではなく実測値で all 区間を作る", () => {
    const options = capture([
      "--seconds",
      "12",
      "--browser-tab",
      "Claude",
      "--browser-address",
      "claude.ai",
    ]);
    expect(capturePaths(options).media).toBe("clips/claude-desktop/new-chat.mp4");
    expect(captureMetadata(options, probe)).toEqual({
      source: "capture:claude.exe",
      video: "clips/claude-desktop/new-chat.mp4",
      width: 1920,
      height: 1140,
      fps: 30,
      duration: 12.034,
      marks: { all: [0, 12.034] },
      regions: {},
      browser: { tab: "Claude", address: "claude.ai" },
    });
    expect(
      captureMetadata(
        capture(["--browser-tab", "Claude", "--browser-address", "claude.ai"]),
        probe,
      ),
    ).toHaveProperty("browser", { tab: "Claude", address: "claude.ai" });
  });
  it("stream の duration が無効なら format を使う", () => {
    expect(
      captureMetadata(
        capture(["--seconds", "1"]),
        JSON.stringify({
          streams: [{ width: 100, height: 200, duration: "N/A" }],
          format: { duration: "1.034" },
        }),
      ),
    ).toHaveProperty("duration", 1.034);
    expect(buildFfprobeArgs("out.mp4")).toEqual([
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=width,height,duration:format=duration",
      "-of",
      "json",
      "out.mp4",
    ]);
  });
  it.each([
    {},
    { streams: [] },
    { streams: [{ width: 0, height: 200 }] },
    { streams: [{ width: 100, height: 200 }] },
    { streams: [{ width: 101, height: 200, duration: 1 }] },
  ])("不正な動画情報を拒む: %j", (data) => {
    expect(() => captureMetadata(capture(["--seconds", "1"]), JSON.stringify(data))).toThrow();
  });
  it("メディアか JSON の片方だけでも、force がなければ上書きを拒む", () => {
    for (const options of [capture(), capture(["--seconds", "1"])]) {
      for (const file of Object.values(capturePaths(options))) {
        expect(() => assertCaptureDestination(options, [file])).toThrow("--force");
        expect(() => assertCaptureDestination({ ...options, force: true }, [file])).not.toThrow();
      }
      expect(() => assertCaptureDestination(options, [])).not.toThrow();
    }
  });
  it("gfxcapture の有無と失敗時の案内", () => {
    expect(hasGfxcapture(" .. gfxcapture       |->V Windows capture\r\n")).toBe(true);
    expect(hasGfxcapture(" .. othercapture     |->V gfxcapture is unavailable")).toBe(false);
    const lines = Array.from({ length: 20 }, (_, i) => `line ${i}`);
    const message = captureFailure({ stderr: lines.join("\n") });
    expect(message).not.toContain("line 7\n");
    expect(message).toContain("line 19\n--list");
    expect(message).toContain("最小化した窓は撮れません");
  });
});
