import { expect, it } from "vitest";
import {
  cliEntryPathFor,
  defaultExecutableCandidates,
  recordingOptions,
  selectsScenario,
  windowsCliPathFrom,
} from "./options";

it("lists executable candidates in platform order", () => {
  expect(defaultExecutableCandidates("linux", {})).toEqual([
    "/opt/vscode/code",
    "/usr/share/code/code",
  ]);
  expect(
    defaultExecutableCandidates("win32", { LOCALAPPDATA: "C:\\Users\\Learner\\AppData\\Local" }),
  ).toEqual(["C:\\Users\\Learner\\AppData\\Local\\Programs\\Microsoft VS Code\\Code.exe"]);
  expect(defaultExecutableCandidates("win32", {})).toEqual([]);
  expect(defaultExecutableCandidates("darwin", {})).toEqual([]);
});

it("finds the CLI entry under the VS Code installation", () => {
  expect(cliEntryPathFor("linux", "/opt/vscode/code")).toBe("/opt/vscode/resources/app/out/cli.js");
  const cmdPath = cliEntryPathFor("win32", "C:\\Microsoft VS Code\\Code.exe");
  expect(cmdPath).toBe("C:\\Microsoft VS Code\\bin\\code.cmd");
  expect(windowsCliPathFrom(cmdPath, '"%~dp0..\\version\\resources\\app\\out\\cli.js"')).toBe(
    "C:\\Microsoft VS Code\\version\\resources\\app\\out\\cli.js",
  );
  expect(() => windowsCliPathFrom(cmdPath, "@echo off")).toThrow(
    "cli.js の場所を読み取れませんでした",
  );
});

it("keeps clip scenarios out of ordinary recordings and selects clips by partial id", () => {
  const normal = { id: "submit" };
  const clip = { id: "submit", clip: "vscode/submit" };
  expect(selectsScenario(normal, recordingOptions([]))).toBe(true);
  expect(selectsScenario(clip, recordingOptions([]))).toBe(false);
  const options = recordingOptions(["--", "--clip", "submit"]);
  expect(options.noNarration).toBe(true);
  expect(options.save).toBe(false);
  expect(selectsScenario(normal, options)).toBe(false);
  expect(selectsScenario(clip, options)).toBe(true);
  expect(selectsScenario({ ...clip, clip: "vscode/open-task" }, options)).toBe(false);
});
it("retains legacy filters and flags", () => {
  const options = recordingOptions(["--no-narration", "--keep-frames", "run-check"]);
  expect(options).toMatchObject({ noNarration: true, keepFrames: true });
  expect(selectsScenario({ id: "run-check" }, options)).toBe(true);
  expect(selectsScenario({ id: "edit-save" }, options)).toBe(false);
  expect(recordingOptions(["--save"]).save).toBe(true);
});
it("rejects ambiguous output modes, missing clip filters and unsafe ids", () => {
  for (const args of [
    ["--clip"],
    ["--clip", "--save"],
    ["--clip", "submit", "--save"],
    ["--save", "--no-narration"],
    ["--unknown"],
    ["--clip", "x", "--clip", "y"],
  ])
    expect(() => recordingOptions(args)).toThrow();
  expect(() =>
    selectsScenario({ id: "x", clip: "../escape" }, recordingOptions(["--clip", "escape"])),
  ).toThrow();
});
