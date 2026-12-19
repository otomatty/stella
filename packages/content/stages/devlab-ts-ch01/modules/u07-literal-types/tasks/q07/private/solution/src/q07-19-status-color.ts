// 問19 在席ステータスから色を返す。"online" は "green"、"busy" は "red"、"offline" は "gray"
//     例: statusColor("busy") → "red"
// 引数や戻り値が決まった値だけを取る場合は、リテラル型を | でつないで型注釈を書いてください。
export function statusColor(status: "online" | "busy" | "offline"): "green" | "red" | "gray" {
  if (status === "online") {
    return "green";
  }
  if (status === "busy") {
    return "red";
  }
  return "gray";
}

export function notify(
  status: "online" | "busy" | "offline",
  message: string,
  urgent: boolean,
): "送信" | "保留" | "破棄" {
  if (message.trim() === "") {
    return "破棄";
  }
  const color = statusColor(status);
  return color === "green" || (color === "red" && urgent) ? "送信" : "保留";
}
