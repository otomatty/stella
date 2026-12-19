// 問17 信号 "red"、"yellow"、"green" を "止まれ"、"注意"、"進め" にする
//     例: signalAction("yellow") → "注意"
// 引数と戻り値に型注釈を付けます。
// switch 文で分けます。
export function signalAction(light: "red" | "yellow" | "green"): "止まれ" | "注意" | "進め" {
  switch (light) {
    case "red":
      return "止まれ";
    case "yellow":
      return "注意";
    case "green":
      return "進め";
  }
}

export function firstStop(
  lights: readonly ("red" | "yellow" | "green")[],
  careful: boolean,
): number | null {
  for (const [i, light] of lights.entries()) {
    const action = signalAction(light);
    if (action === "止まれ" || (action === "注意" && careful)) {
      return i;
    }
  }
  return null;
}
