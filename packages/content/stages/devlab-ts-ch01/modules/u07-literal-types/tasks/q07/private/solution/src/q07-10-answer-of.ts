// 問10 true なら "yes"、false なら "no" を返す
//     例: answerOf(true) → "yes"
// 引数や戻り値が決まった値だけを取る場合は、リテラル型を | でつないで型注釈を書いてください。
export function answerOf(flag: boolean): "yes" | "no" {
  return flag ? "yes" : "no";
}

export function approve(yes: boolean, no: boolean): "yes" | "no" | "invalid" {
  if (yes === no) {
    return "invalid";
  }
  return answerOf(yes);
}
