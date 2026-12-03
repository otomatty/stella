// 問4 型 ColorName を、定数 COLOR_CODES のキーとして作る
//
// 入力: 定義済みの定数 COLOR_CODES
// 出力: export する型 ColorName。COLOR_CODES のキーのユニオン型（"red" | "green" | "blue"）と同じになる
// 例:
//   const c: ColorName = "red"  // 代入できる
//   const c: ColorName = "#ff0000"  // 代入できない（キーではなく値）
// 条件:
//   - キーを手で書き並べず、COLOR_CODES の型から作る

export const COLOR_CODES = { red: "#ff0000", green: "#00ff00", blue: "#0000ff" } as const;

// ここに型 ColorName を書く
