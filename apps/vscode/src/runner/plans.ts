/**
 * runnerId から、実行する手順の並びを決める。手順の中身は steps.ts が固定で持つ。
 */

import type { TaskManifest } from "@stella/shared/tasks/manifest";
import { RUNNERS } from "@stella/shared/tasks/runners";
import {
  browsersStep,
  bunFormatStep,
  ciStep,
  depsStep,
  diagnoseStep,
  dotnetBuildStep,
  dotnetRestoreStep,
  dotnetTestStep,
  formatStep,
  gitRecordStep,
  lintStep,
  nextBuildStep,
  oxlintStep,
  playwrightStep,
  type StepDefinition,
  staticStep,
  tscStep,
  vitestStep,
} from "./steps.js";

export function buildPlan(manifest: TaskManifest): StepDefinition[] {
  const checks: StepDefinition[] = [];
  if (manifest.checks.lint) checks.push(manifest.toolchain === 2 ? oxlintStep : lintStep);
  if (manifest.checks.format) checks.push(manifest.toolchain === 2 ? bunFormatStep : formatStep);
  switch (RUNNERS[manifest.runner].plan) {
    case "git":
      return [...(manifest.static?.checks.length ? [staticStep] : []), gitRecordStep];
    case "static":
      return [staticStep];
    case "diagnose":
      return [diagnoseStep];
    case "vitest":
      return [depsStep, ...checks, vitestStep];
    case "typescript":
      return [depsStep, ...checks, tscStep, vitestStep];
    case "playwright":
      return [depsStep, browsersStep, ...checks, playwrightStep];
    case "next":
      return [depsStep, browsersStep, ...checks, nextBuildStep, playwrightStep];
    case "ci":
      return [ciStep];
    case "dotnet":
      return [dotnetRestoreStep, dotnetBuildStep, dotnetTestStep];
  }
}
