// 問15 true なら 1、false なら 0 を返す
//     例: bitOf(true) → 1
// 引数や戻り値が決まった値だけを取る場合は、リテラル型を | でつないで型注釈を書いてください。
export function bitOf(flag: boolean): 0 | 1 {
  return flag ? 1 : 0;
}

export function flags(read: boolean, write: boolean): 0 | 1 | 2 | 3 {
  const bit = bitOf(read);
  if (write) {
    return bit === 1 ? 3 : 2;
  }
  return bit;
}
