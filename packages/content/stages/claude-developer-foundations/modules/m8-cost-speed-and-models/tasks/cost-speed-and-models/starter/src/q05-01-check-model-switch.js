// 問6 モデルの切り替え判定を直す
//
// 納品書から品名と個数を読み取るアプリです。リリース前に canSwitch(current, candidate, evalRuns, requirements) を呼びます。結果が可なら、一部の処理で候補モデルを試せます。
//
// 障害の報告
//
// > 切り替え判定は「可」でした。試験運用を始めると、品名の読み違いが増えました。待ち時間も伸びています。見積もりでは安くなるはずなのに、読み直しまで含めた集計では費用が上がりました。
//
// 証拠（この課題用の評価記録。料金は架空です）
//
// ```text
// 設定: evalSetVersion=v3 minPassRate=95 maxP95Ms=1600 maxCostPerCompletedTask=8
// model            evalSetVersion  passRate(%)  p95Ms  unitPrice(円)  costPerCompletedTask(円)
// claude-opus-5-5   v3              97           1500   6             7
// claude-haiku-5-5  v4              99           1000   2             4
// claude-haiku-5-5  v3              94           2000   2             9
// 判定記録: evalSetVersion=v3 canSwitch=true reasons=[]
// ```
//
// p95Ms は応答時間の 95 パーセンタイル（応答の約 95% が収まる時間）です。unitPrice は最初の処理 1 回の単価です。costPerCompletedTask は再処理を含む完了 1 件あたりの費用です。
//
// 直したあとの動き
//
// - current と candidate はモデル ID です。evalRuns は表の列名をキーに持つオブジェクトの配列です。各モデルの各版につき記録は最大 1 件です。
// - requirements.evalSetVersion の版で、両モデルの記録をそろえます。片方でもなければ { canSwitch: false, reasons: ["eval-set"] } を返します。
// - 候補の合格率が minPassRate 以上で、現行の合格率以上なら品質の条件を満たします。満たさないときの理由は "quality" です。
// - 候補の p95Ms は maxP95Ms 以下、costPerCompletedTask は maxCostPerCompletedTask 以下が条件です。超えたときの理由はそれぞれ "latency"、"cost" です。
// - { canSwitch, reasons } を返します。満たさない条件を品質、時間、費用の順にすべて入れます。理由が 0 件のときだけ canSwitch を true にします。
//
// 合格率・応答時間・費用がすべて基準ちょうどで、現行の合格率も下回らなければ切り替え可能です。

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
  if (candidateRun.unitPrice >= currentRun.unitPrice)
    reasons.push("unit-price");
  return { canSwitch: reasons.length === 0, reasons };
}
