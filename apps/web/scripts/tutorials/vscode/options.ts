import path from "node:path";
import { validateClipId } from "../lib/clips";

export function defaultExecutableCandidates(platform: NodeJS.Platform, env: NodeJS.ProcessEnv) {
  if (platform === "linux") return ["/opt/vscode/code", "/usr/share/code/code"];
  if (platform === "win32" && env.LOCALAPPDATA) {
    return [path.win32.join(env.LOCALAPPDATA, "Programs/Microsoft VS Code/Code.exe")];
  }
  return [];
}

export function cliEntryPathFor(platform: NodeJS.Platform, executable: string) {
  if (platform === "linux") {
    return path.posix.join(path.posix.dirname(executable), "resources/app/out/cli.js");
  }
  return path.win32.join(path.win32.dirname(executable), "bin", "code.cmd");
}

export function windowsCliPathFrom(cmdPath: string, cmd: string) {
  const cliReference = /"(%~dp0[^"\r\n]*[\\/]cli\.js)"/i.exec(cmd)?.[1];
  if (!cliReference) throw new Error(`${cmdPath} から cli.js の場所を読み取れませんでした`);
  return path.win32.resolve(path.win32.dirname(cmdPath), cliReference.slice(5));
}

export function recordingOptions(argv: string[]) {
  const args = argv.filter((arg) => arg !== "--");
  const filters: string[] = [];
  let clip: string | undefined;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--clip") {
      if (clip !== undefined) throw new Error("--clip は 1 回だけ指定してください");
      clip = args[++i];
      if (!clip || clip.startsWith("--"))
        throw new Error("--clip には id の一部を指定してください");
    } else if (["--save", "--no-narration", "--keep-frames"].includes(arg)) continue;
    else if (arg.startsWith("--")) throw new Error(`不明な引数: ${arg}`);
    else filters.push(arg);
  }
  const save = args.includes("--save");
  if (save && clip !== undefined) throw new Error("--clip と --save は同時に指定できません");
  if (save && args.includes("--no-narration"))
    throw new Error(
      "--save と --no-narration は同時に指定できません。教材には音声付きの動画を保存します",
    );
  return {
    clip,
    filters,
    save,
    noNarration: clip !== undefined || args.includes("--no-narration"),
    keepFrames: args.includes("--keep-frames"),
  };
}
export function selectsScenario(
  s: { id: string; clip?: string },
  options: ReturnType<typeof recordingOptions>,
) {
  if (s.clip !== undefined) validateClipId(s.clip);
  if (options.clip === undefined ? s.clip !== undefined : !s.clip?.includes(options.clip))
    return false;
  return !options.filters.length || options.filters.some((f) => s.id.includes(f));
}
