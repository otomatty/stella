/**
 * 課題の手順で外部プロセスを起動する。
 *
 * - シェルを通さず、実行ファイルと引数の配列で起動する。引数は runner の固定の手順が
 *   決めたものだけで、課題ファイルや画面から来た文字列は入らない。
 * - 時間切れ・中断のときは子プロセスごと止める (npm や Vitest は子を起動するため)。
 *   止めても出力が閉じなければ、猶予のあとで打ち切る。
 * - 出力は末尾だけを持つ。巨大なログでメモリを使い切らないため。
 */

import { type ChildProcess, type SpawnOptions, spawn } from "node:child_process";
import { readEnv } from "./toolchain.js";

export interface ProcessSpec {
  /** 実行ファイルの絶対パス。シェルは通さないので、Windows の .cmd / .bat は起動できない。 */
  file: string;
  args: readonly string[];
  cwd: string;
  env: NodeJS.ProcessEnv;
  timeoutMs: number;
  /** 指定したときだけ、子プロセスの stdin に書いて閉じる。 */
  input?: string;
}

/** 時間切れ・中断で止めたあと、close をこれだけ待つ。 */
const KILL_GRACE_MS = 3_000;
/** プロセスが終わったあと、close をこれだけ待つ。孫がパイプを持ったまま残る場合のため。 */
const CLOSE_GRACE_MS = 2_000;

export interface ProcessOptions {
  signal?: AbortSignal;
  /** 出力を逐次受け取る (実行ログ用)。 */
  onOutput?: (chunk: string) => void;
  /** stdout・stderr それぞれに残す最大の文字数。 */
  maxOutputChars?: number;
  platform?: NodeJS.Platform;
  /** 時間切れ・中断のあと close を待つ時間。既定は 3 秒。 */
  killGraceMs?: number;
  /** exit のあと close を待つ時間。既定は 2 秒。 */
  closeGraceMs?: number;
}

export interface ProcessOutcome {
  exitCode: number | null;
  stdout: string;
  stderr: string;
  truncated: boolean;
  timedOut: boolean;
  aborted: boolean;
  /** 起動できなかったときの理由 (ENOENT など)。 */
  spawnError?: string;
  durationMs: number;
}

const DEFAULT_MAX_OUTPUT_CHARS = 256 * 1024;

class TailBuffer {
  private text = "";
  truncated = false;

  constructor(private readonly max: number) {}

  push(chunk: string): void {
    this.text += chunk;
    if (this.text.length > this.max) {
      this.text = this.text.slice(this.text.length - this.max);
      this.truncated = true;
    }
  }

  toString(): string {
    return this.text;
  }
}

/**
 * Windows でプロセスを子ごと止めるコマンド。taskkill の `/T` が子孫までたどり、`/F` で
 * 強制終了する。taskkill は PATH ではなく Windows のフォルダーから決め打ちで起動する
 * (課題フォルダーに置かれた taskkill.exe を拾わないため)。
 */
export function windowsTreeKill(
  pid: number,
  env: NodeJS.ProcessEnv,
): { file: string; args: string[] } {
  const systemRoot = (readEnv(env, "SystemRoot") ?? "C:\\Windows").replace(/[\\/]+$/, "");
  return {
    file: `${systemRoot}\\System32\\taskkill.exe`,
    args: ["/pid", String(pid), "/T", "/F"],
  };
}

export interface KillTreeDeps {
  spawn: (file: string, args: string[], options: SpawnOptions) => Pick<ChildProcess, "on">;
  kill: (pid: number, signal: NodeJS.Signals) => void;
  env: NodeJS.ProcessEnv;
}

const defaultKillDeps: KillTreeDeps = {
  spawn: (file, args, options) => spawn(file, args, options),
  kill: (pid, signal) => process.kill(pid, signal),
  env: process.env,
};

/** 時間切れ・中断のとき、起動したプロセスを子ごと止める。 */
export function killTree(
  pid: number,
  platform: NodeJS.Platform,
  deps: KillTreeDeps = defaultKillDeps,
): void {
  try {
    if (platform === "win32") {
      const { file, args } = windowsTreeKill(pid, deps.env);
      deps
        .spawn(file, args, { windowsHide: true, stdio: "ignore", shell: false })
        .on("error", () => undefined);
    } else {
      // detached で起動しているので、負の pid でプロセスグループごと止まる。
      deps.kill(-pid, "SIGKILL");
    }
  } catch {
    // すでに終わっている。
  }
}

/**
 * 起動の設定。シェルは通さない。POSIX は新しいプロセスグループにして、止めるときに
 * グループごと止める。Windows は detached にすると別のコンソールが開くので使わず、
 * taskkill /T で子孫をたどる。
 */
export function spawnOptions(
  spec: Pick<ProcessSpec, "cwd" | "env">,
  platform: NodeJS.Platform,
): SpawnOptions {
  return {
    cwd: spec.cwd,
    env: spec.env,
    shell: false,
    windowsHide: true,
    detached: platform !== "win32",
  };
}

export function runProcess(
  spec: ProcessSpec,
  options: ProcessOptions = {},
): Promise<ProcessOutcome> {
  const platform = options.platform ?? process.platform;
  const max = options.maxOutputChars ?? DEFAULT_MAX_OUTPUT_CHARS;
  const killGraceMs = options.killGraceMs ?? KILL_GRACE_MS;
  const closeGraceMs = options.closeGraceMs ?? CLOSE_GRACE_MS;
  const stdout = new TailBuffer(max);
  const stderr = new TailBuffer(max);
  const started = Date.now();

  return new Promise((resolve) => {
    // 始める前に中断されていれば、起動しない。
    if (options.signal?.aborted) {
      resolve({
        exitCode: null,
        stdout: "",
        stderr: "",
        truncated: false,
        timedOut: false,
        aborted: true,
        durationMs: 0,
      });
      return;
    }

    let settled = false;
    let timedOut = false;
    let aborted = false;
    let child: ChildProcess | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let killGrace: ReturnType<typeof setTimeout> | undefined;
    let closeGrace: ReturnType<typeof setTimeout> | undefined;
    let onAbort: () => void = () => undefined;

    const stop = () => {
      if (child?.pid !== undefined) killTree(child.pid, platform);
    };
    // close が来ないとき、孫が持ったままのパイプを切って待つのをやめる。
    const cutPipes = () => {
      child?.stdout?.destroy();
      child?.stderr?.destroy();
    };
    const finish = (exitCode: number | null, spawnError?: string) => {
      if (settled) return;
      settled = true;
      if (timer !== undefined) clearTimeout(timer);
      if (killGrace !== undefined) clearTimeout(killGrace);
      if (closeGrace !== undefined) clearTimeout(closeGrace);
      options.signal?.removeEventListener("abort", onAbort);
      resolve({
        exitCode,
        stdout: stdout.toString(),
        stderr: stderr.toString(),
        truncated: stdout.truncated || stderr.truncated,
        timedOut,
        aborted,
        ...(spawnError ? { spawnError } : {}),
        durationMs: Date.now() - started,
      });
    };
    const finishAfterCut = (exitCode: number | null) => {
      try {
        cutPipes();
      } finally {
        finish(exitCode);
      }
    };
    const armKillGrace = () => {
      if (settled || killGrace !== undefined) return;
      killGrace = setTimeout(() => finishAfterCut(null), killGraceMs);
    };
    onAbort = () => {
      if (settled) return;
      aborted = true;
      stop();
      armKillGrace();
    };

    try {
      child = spawn(spec.file, [...spec.args], spawnOptions(spec, platform));
    } catch (error) {
      // Windows で .cmd を渡したときなど、同期的に失敗することがある。
      const code = (error as NodeJS.ErrnoException).code;
      finish(null, code ?? (error instanceof Error ? error.message : String(error)));
      return;
    }

    timer = setTimeout(() => {
      if (settled) return;
      timedOut = true;
      stop();
      armKillGrace();
    }, spec.timeoutMs);
    options.signal?.addEventListener("abort", onAbort, { once: true });

    if (spec.input !== undefined) {
      const stdin = child.stdin;
      if (stdin) {
        // 子が先に終わると EPIPE になる。手順全体を落とさない。
        stdin.on("error", () => undefined);
        try {
          stdin.end(spec.input);
        } catch {
          // すでに閉じている。
        }
      }
    }

    child.stdout?.setEncoding("utf8");
    child.stderr?.setEncoding("utf8");
    child.stdout?.on("data", (chunk: string) => {
      stdout.push(chunk);
      options.onOutput?.(chunk);
    });
    child.stderr?.on("data", (chunk: string) => {
      stderr.push(chunk);
      options.onOutput?.(chunk);
    });
    child.on("error", (error: NodeJS.ErrnoException) => finish(null, error.code ?? error.message));
    child.on("exit", (code) => {
      if (settled || closeGrace !== undefined) return;
      // プロセスは終わっている。close を待つ間に時間切れへ進まない。
      if (timer !== undefined) {
        clearTimeout(timer);
        timer = undefined;
      }
      closeGrace = setTimeout(() => {
        // 親が終わっても、同じグループでパイプを持つ子孫は残っていることがある。
        stop();
        finishAfterCut(code);
      }, closeGraceMs);
    });
    child.on("close", (code) => finish(code));
  });
}

/**
 * 子プロセスに渡す環境変数。対話や色付き出力を止める。
 * 課題の道具 (Next.js・Storybook) が受講者の端末から利用状況を送らないようにもする。
 */
export function childEnv(base: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
  return {
    ...base,
    CI: "1",
    NO_COLOR: "1",
    FORCE_COLOR: "0",
    npm_config_update_notifier: "false",
    npm_config_fund: "false",
    npm_config_audit: "false",
    NEXT_TELEMETRY_DISABLED: "1",
    STORYBOOK_DISABLE_TELEMETRY: "1",
  };
}

const ANSI_PATTERN = new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*[A-Za-z]`, "g");

/** 端末の色指定を取り除く。NO_COLOR を付けても色を出す道具がある。 */
export function stripAnsi(text: string): string {
  return text.replace(ANSI_PATTERN, "");
}

/** ログの末尾 n 行。 */
export function tailLines(text: string, lines = 30): string {
  const all = stripAnsi(text).replace(/\r\n/g, "\n").trimEnd().split("\n");
  return all.slice(Math.max(0, all.length - lines)).join("\n");
}
