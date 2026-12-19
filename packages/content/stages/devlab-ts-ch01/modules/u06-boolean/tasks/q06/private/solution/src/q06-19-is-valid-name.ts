// 問19 空ではなく、max 文字以下なら true
//     例: isValidName("山田", 10) → true
// 戻り値には型注釈を付けてください。
// 判定式の結果を return の1行で返せます。
export function isValidName(name: string, max: number): boolean {
  return name.length > 0 && name.length <= max;
}

export function canRegister(name: string, reserved: string, max: number): boolean {
  const s = name.trim();
  return isValidName(s, max) && !/^\d/.test(s) && s.toLowerCase() !== reserved.trim().toLowerCase();
}
