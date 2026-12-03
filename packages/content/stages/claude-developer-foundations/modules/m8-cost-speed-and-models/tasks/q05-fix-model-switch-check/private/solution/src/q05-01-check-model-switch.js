export function canSwitch(current, candidate, evalRuns, requirements) {
  const { evalSetVersion } = requirements;
  const currentRun = evalRuns.find(
    (run) => run.model === current && run.evalSetVersion === evalSetVersion,
  );
  const candidateRun = evalRuns.find(
    (run) => run.model === candidate && run.evalSetVersion === evalSetVersion,
  );
  if (!currentRun || !candidateRun) {
    return { canSwitch: false, reasons: ["eval-set"] };
  }

  const reasons = [];
  if (
    candidateRun.passRate < requirements.minPassRate ||
    candidateRun.passRate < currentRun.passRate
  ) {
    reasons.push("quality");
  }
  if (candidateRun.p95Ms > requirements.maxP95Ms) reasons.push("latency");
  if (
    candidateRun.costPerCompletedTask > requirements.maxCostPerCompletedTask
  ) {
    reasons.push("cost");
  }
  return { canSwitch: reasons.length === 0, reasons };
}
