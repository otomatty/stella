// 問13 型 ClickHandler を、関数 handleClick の型として作る（typeof handleClick）
//
// 入力: 定義済みの関数 handleClick（書き換えない）
// 出力: export する型 ClickHandler。handleClick の型（(x: number, y: number) => string）と同じになる
// 例:
//   const h: ClickHandler = handleClick  // 代入できる
//   const h: ClickHandler = (x: number) => String(x)  // 代入できない（引数が足りない）
// 条件:
//   - 関数の型を手で書き並べず、handleClick の型から作る
//   - 定義済みの関数は書き換えない

export function handleClick(x: number, y: number): string {
  return `${x},${y}`;
}

// ここに型 ClickHandler を書く
