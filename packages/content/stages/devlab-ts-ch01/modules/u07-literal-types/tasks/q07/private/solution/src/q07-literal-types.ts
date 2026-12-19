// 問題
// 1. 関数 move(position, direction) を書いてください
//    - direction には "up" か "down" だけを渡せるように、リテラル型で型注釈を付ける
//    - "up" なら position + 1、"down" なら position - 1 を返す
//    ヒント: "up" | "down" のように | でつなぐと、どちらかの値だけを受け付ける型になる
//            （| の詳しい使い方は03章で扱う）
//
// 2. 定数 START_POSITION を、export を付けて宣言してください
//    - 値は 0。型注釈は書かずに、推論される型が 0 になるようにする
//
// 説明すること（答えは、この下に // のコメントで書く）
// - let で宣言した場合と const で宣言した場合で、推論される型がどう変わるか。なぜそうなるのか

export function move(position: number, direction: "up" | "down"): number {
  if (direction === "up") {
    return position + 1;
  }
  return position - 1;
}

// let だと再代入できるので number に広がる（widening）。const は再代入できないので 0 のまま
export const START_POSITION = 0;

export function elevator(
  floor: number,
  input: string,
  locked: boolean,
): "上昇" | "下降" | "停止" | "入力エラー" {
  const direction = input.trim().toLowerCase();
  if ((direction !== "up" && direction !== "down") || floor < START_POSITION || floor > 5) {
    return "入力エラー";
  }
  const next = move(floor, direction);
  if (locked || next < START_POSITION || next > 5) {
    return "停止";
  }
  return next > floor ? "上昇" : "下降";
}
