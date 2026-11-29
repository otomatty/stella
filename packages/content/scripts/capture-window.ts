import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { link, mkdir, mkdtemp, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

export type CaptureOptions = {
  list: false;
  exe: string;
  title?: string;
  out: string;
  seconds?: number;
  delay: number;
  crop: [number, number, number, number];
  cursor: boolean;
  browser?: { tab: string; address: string };
  force: boolean;
};

const apps: Record<string, string> = {
  claude: "claude.exe",
  chrome: "chrome.exe",
  vscode: "Code.exe",
  edge: "msedge.exe",
  terminal: "WindowsTerminal.exe",
};

export function parseCaptureArgs(argv: string[]): CaptureOptions | { list: true } {
  const args = argv[0] === "--" ? argv.slice(1) : argv;
  const values = new Map<string, string>();
  const flags = new Set<string>();
  const valueNames = new Set([
    "--app",
    "--title",
    "--out",
    "--seconds",
    "--delay",
    "--crop",
    "--browser-tab",
    "--browser-address",
  ]);
  for (let i = 0; i < args.length; i++) {
    const key = args[i];
    if (values.has(key) || flags.has(key)) throw new Error(`${key} が重複しています`);
    if (["--list", "--cursor", "--no-cursor", "--force"].includes(key)) {
      flags.add(key);
    } else if (valueNames.has(key)) {
      const value = args[++i];
      if (!value || value.startsWith("--") || value.includes("\0"))
        throw new Error(`${key} の値を指定してください`);
      values.set(key, value);
    } else {
      throw new Error(`不明な引数です: ${key}`);
    }
  }
  if (flags.has("--list")) {
    if (args.length !== 1) throw new Error("--list は単独で指定してください");
    return { list: true };
  }
  const app = values.get("--app");
  const out = values.get("--out");
  if (!app?.trim()) throw new Error("--app は必須です");
  if (/[\\/\r\n]/.test(app)) throw new Error("--app はパスではなく実行ファイル名にしてください");
  const exe = Object.hasOwn(apps, app) ? apps[app] : /\.exe$/i.test(app) ? app : `${app}.exe`;
  if (!out || !/^[a-z0-9-]+\/[a-z0-9-]+$/.test(out))
    throw new Error("--out は英小文字・数字・ハイフンで <組>/<名前> を指定してください");
  if (["web", "vscode"].includes(out.split("/")[0]))
    throw new Error(
      "web/・vscode/ は Playwright の収録用です。vscode-desktop/ など別の組を使ってください",
    );
  const number = (key: string, min: number, max: number) => {
    const raw = values.get(key);
    if (raw === undefined) return undefined;
    const n = Number(raw);
    if (!/^\d+(?:\.\d+)?$/.test(raw) || !Number.isFinite(n) || n < min || n > max)
      throw new Error(`${key} は ${min}〜${max} の秒数にしてください`);
    return n;
  };
  const seconds = number("--seconds", 0.5, 120);
  const delay = number("--delay", 0, Number.MAX_SAFE_INTEGER) ?? 0;
  const rawCrop = values.get("--crop") ?? "0,0,0,0";
  const crop = rawCrop.split(",").map(Number);
  if (
    !/^\d+,\d+,\d+,\d+$/.test(rawCrop) ||
    !crop.every((n) => Number.isSafeInteger(n) && n <= 2147483647)
  )
    throw new Error("--crop は左,上,右,下の順に 0 以上の整数を4つ指定してください");
  if (flags.has("--cursor") && flags.has("--no-cursor"))
    throw new Error("--cursor と --no-cursor は同時に指定できません");
  const tab = values.get("--browser-tab");
  const address = values.get("--browser-address");
  if ((tab === undefined) !== (address === undefined))
    throw new Error("--browser-tab と --browser-address は2つそろえて指定してください");
  if (
    tab !== undefined &&
    address !== undefined &&
    (tab.length > 20 || address.length > 70 || /[\r\n]/.test(tab + address))
  )
    throw new Error(
      "ブラウザーのタブ名は1〜20字、アドレスは1〜70字で、改行を含めず指定してください",
    );
  return {
    list: false,
    exe,
    title: values.get("--title"),
    out,
    seconds,
    delay,
    crop: crop as CaptureOptions["crop"],
    cursor: flags.has("--cursor") || (!flags.has("--no-cursor") && seconds !== undefined),
    ...(tab !== undefined && address !== undefined ? { browser: { tab, address } } : {}),
    force: flags.has("--force"),
  };
}

/** AVOption の値、次に filtergraph の順にエスケープする。シェル用の層は不要。 */
export function escapeFilterValue(value: string): string {
  return value.replace(/[\\':\s]/g, "\\$&").replace(/[\\'[\],;]/g, "\\$&");
}

export function buildCaptureFilter(options: CaptureOptions): string {
  const pattern = `(?i)^${options.exe.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`;
  const fields = [
    `window_exe=${escapeFilterValue(pattern)}`,
    ...(options.title === undefined ? [] : [`window_title=${escapeFilterValue(options.title)}`]),
    `capture_cursor=${Number(options.cursor)}`,
    "max_framerate=30",
    ...["left", "top", "right", "bottom"].map((side, i) => `crop_${side}=${options.crop[i]}`),
  ];
  return `gfxcapture=${fields.join(":")},hwdownload,format=bgra`;
}

export function capturePaths(options: CaptureOptions) {
  const base = `${options.seconds === undefined ? "shots" : "clips"}/${options.out}`;
  return {
    media: `${base}.${options.seconds === undefined ? "png" : "mp4"}`,
    json: `${base}.json`,
  };
}

export function buildFfmpegArgs(options: CaptureOptions, output: string): string[] {
  const args = [
    "-hide_banner",
    "-loglevel",
    "error",
    "-nostdin",
    options.force ? "-y" : "-n",
    "-f",
    "lavfi",
    "-i",
    buildCaptureFilter(options),
  ];
  if (options.seconds === undefined) {
    args.push("-frames:v", "1", "-update", "1");
  } else {
    args.push(
      "-t",
      String(options.seconds),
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
    );
  }
  return [...args, output];
}

export function buildFfprobeArgs(file: string): string[] {
  return [
    "-v",
    "error",
    "-select_streams",
    "v:0",
    "-show_entries",
    "stream=width,height,duration:format=duration",
    "-of",
    "json",
    file,
  ];
}

export function captureMetadata(options: CaptureOptions, probe: string) {
  const data = JSON.parse(probe);
  const stream = data.streams?.[0];
  const width = Number(stream?.width);
  const height = Number(stream?.height);
  if (![width, height].every((n) => Number.isSafeInteger(n) && n > 0))
    throw new Error("ffprobe から画像の大きさを取得できませんでした");
  const base = {
    source: `capture:${options.exe}`,
    width,
    height,
    regions: {},
    ...(options.browser ? { browser: options.browser } : {}),
  };
  if (options.seconds === undefined) return base;
  const duration = [stream?.duration, data.format?.duration]
    .map(Number)
    .find((n) => Number.isFinite(n) && n > 0);
  if (duration === undefined || width % 2 || height % 2)
    throw new Error("ffprobe の動画の長さ、または偶数の幅・高さを確認できませんでした");
  return {
    ...base,
    video: capturePaths(options).media,
    fps: 30,
    duration,
    marks: { all: [0, duration] },
  };
}

export function assertCaptureDestination(options: CaptureOptions, existing: string[]) {
  const paths = capturePaths(options);
  if (!options.force && existing.some((file) => file === paths.media || file === paths.json))
    throw new Error("出力先に素材があります。上書きする場合は --force を指定してください");
}

export function hasGfxcapture(filters: string): boolean {
  return /^\s*\S+\s+gfxcapture\s+/m.test(filters);
}

export function captureProcessOptions(options: CaptureOptions) {
  return {
    windowsHide: true,
    timeout: ((options.seconds ?? 0) + 15) * 1000,
    killSignal: "SIGKILL" as const,
    maxBuffer: 4 * 1024 * 1024,
  };
}

export function captureFailure(error: unknown): string {
  if (
    typeof error === "object" &&
    error !== null &&
    "killed" in error &&
    error.killed &&
    "signal" in error &&
    error.signal === "SIGKILL"
  )
    return "窓がほかの窓に隠れていると描画が止まり、撮れないことがあります。撮る窓を前面に出してから撮り直してください";
  const stderr =
    typeof error === "object" && error !== null && "stderr" in error
      ? String(error.stderr)
      : String(error);
  return `${stderr.trim().split(/\r?\n/).slice(-12).join("\n")}\n--list で窓の一覧を確かめてください。最小化した窓は撮れません`;
}

const run = promisify(execFile);
const root = fileURLToPath(new URL("../", import.meta.url));

/** 同じボリュームの完成済みファイルを公開し、片方の失敗では元の一組へ戻す。 */
export async function saveCapturePair(
  source: { media: string; json: string },
  destination: { media: string; json: string },
  force: boolean,
  operations = { link, rename },
) {
  const backup = await mkdtemp(join(dirname(destination.media), ".capture-backup-"));
  const saved: { target: string; backup: string }[] = [];
  const published: string[] = [];
  let cleanup = true;
  try {
    if (force) {
      for (const key of ["media", "json"] as const) {
        if (!existsSync(destination[key])) continue;
        const file = join(backup, key);
        await operations.rename(destination[key], file);
        saved.push({ target: destination[key], backup: file });
      }
    }
    for (const key of ["media", "json"] as const) {
      // link は既存ファイルを上書きせず、書きかけのファイルも作らない。
      await operations.link(source[key], destination[key]);
      published.push(destination[key]);
    }
  } catch (error) {
    try {
      for (const file of published) await rm(file);
      for (const file of saved) await operations.rename(file.backup, file.target);
    } catch (rollbackError) {
      cleanup = false;
      throw new AggregateError([error, rollbackError], `復元できない素材を残しました: ${backup}`);
    }
    throw error;
  } finally {
    if (cleanup) await rm(backup, { recursive: true, force: true });
  }
}

async function main() {
  if (process.platform !== "win32") throw new Error("Windows 専用です");
  const options = parseCaptureArgs(process.argv.slice(2));
  if (options.list) {
    const { stdout } = await run(
      "powershell.exe",
      [
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        "[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new(); Get-Process | Where-Object { $_.MainWindowTitle } | Sort-Object ProcessName, MainWindowTitle | ForEach-Object { '{0}.exe\t{1}' -f $_.ProcessName, $_.MainWindowTitle }",
      ],
      { windowsHide: true, encoding: "utf8" },
    );
    console.log(stdout.trim() || "タイトルのある窓がありません");
    return;
  }
  const paths = capturePaths(options);
  const existing = () => Object.values(paths).filter((file) => existsSync(join(root, file)));
  assertCaptureDestination(options, existing());
  const { stdout, stderr } = await run("ffmpeg", ["-hide_banner", "-filters"], {
    windowsHide: true,
  });
  if (!hasGfxcapture(stdout + "\n" + stderr))
    throw new Error("ffmpeg 8 以降が必要です。gfxcapture を含む Windows 版を用意してください");
  // メディアと付帯情報がそろうまで既存素材に触れない。一時ファイルは同じ組の中に置く。
  const directory = dirname(join(root, paths.media));
  await mkdir(directory, { recursive: true });
  const temp = await mkdtemp(join(directory, ".capture-"));
  try {
    for (let remaining = options.delay; remaining > 0; ) {
      console.log(`撮影開始まで ${Math.ceil(remaining)} 秒`);
      const step = Math.min(1, remaining);
      await new Promise((done) => setTimeout(done, step * 1000));
      remaining -= step;
    }
    const media = join(temp, options.seconds === undefined ? "capture.png" : "capture.mp4");
    try {
      await run("ffmpeg", buildFfmpegArgs(options, media), captureProcessOptions(options));
    } catch (error) {
      throw new Error(captureFailure(error));
    }
    const probe = await run("ffprobe", buildFfprobeArgs(media), { windowsHide: true });
    const meta = captureMetadata(options, probe.stdout);
    const json = join(temp, "capture.json");
    await writeFile(json, `${JSON.stringify(meta, null, 2)}\n`);
    assertCaptureDestination(options, existing());
    await saveCapturePair(
      { media, json },
      { media: join(root, paths.media), json: join(root, paths.json) },
      options.force,
    );
    console.log(`出力: ${join(root, paths.media)}\n付帯情報: ${join(root, paths.json)}`);
    console.log(
      `${meta.width}×${meta.height}${"duration" in meta ? ` / ${meta.duration} 秒` : ""}`,
    );
    console.log(
      "このリポジトリは公開です。氏名・メールアドレス・組織名・API キー・請求の情報・ほかの会話の題が写っていないことを確かめてからコミットしてください。",
    );
    console.log("写っていたら、出ない状態にするか --crop で外して撮り直します。");
  } finally {
    // mkdtemp でこの実行が作ったディレクトリだけを片付ける。
    await rm(temp, { recursive: true, force: true });
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
}
