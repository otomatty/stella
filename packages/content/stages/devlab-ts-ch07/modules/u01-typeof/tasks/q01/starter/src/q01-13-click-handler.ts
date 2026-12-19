// 問13 型 ClickHandler を、関数 handleClick の型として作る（typeof handleClick）
//
// 入力: 定義済みの関数 handleClick（書き換えない）
// 出力: export する型 ClickHandler。handleClick の型（(x: number, y: number) => string）と同じになる
// 例:
//   const h: ClickHandler = handleClick  // 代入できる
//   const h: ClickHandler = (x: string, y: string) => x + y  // 代入できない（引数の型が違う）
// 条件:
//   - 関数の型を手で書き並べず、handleClick の型から作る
//   - 定義済みの関数は書き換えない
//
// 追加する関数も同じファイルから export します。
// labels(points: readonly [number, number][], handle: ClickHandler): string[]
// 各点の2つの座標を順に handle に渡し、戻り値を並べます。
// 例　labels([[1,2],[3,0]],handleClick) → ["1,2","3,0"]
//
// 復習　問4、問11、問12、05章Q07問2、06章Q01問1

export function handleClick(x: number, y: number): string {
  return `${x},${y}`;
}

// ここに型 ClickHandler を書く
