// 問14 気分 "happy"、"sad"、"angry" を "😊"、"😢"、"😠" にする
//     例: moodEmoji("sad") → "😢"
// 引数と戻り値に型注釈を付けます。
// switch 文で分けます。
export function moodEmoji(mood: "happy" | "sad" | "angry"): "😊" | "😢" | "😠" {
  switch (mood) {
    case "happy":
      return "😊";
    case "sad":
      return "😢";
    case "angry":
      return "😠";
  }
}

export function reaction(name: string, mood: "happy" | "sad" | "angry" | null): string {
  const s = name.trim();
  const label = s === "" ? "匿名" : s;
  return mood === null ? label : `${label} ${moodEmoji(mood)}`;
}
