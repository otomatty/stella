// 問4 型 Notifications を、SETTINGS の notifications プロパティの型として作る（(typeof
// SETTINGS)["notifications"]）
//
// 入力: 定義済みの定数 SETTINGS（書き換えない）
// 出力: export する型 Notifications。SETTINGS の notifications プロパティの型（{ email: boolean;
// push: boolean }）と同じになる
// 例:
//   const n: Notifications = { email: true, push: false }  // 代入できる
//   const n: Notifications = { email: true }  // 代入できない（push が足りない）
// 条件:
//   - 型を手で書き並べず、SETTINGS の型から作る
//   - 定義済みの定数は書き換えない
//
// 復習　問1、問3、03章Q01問2

export const SETTINGS = {
  theme: "light",
  fontSize: 14,
  notifications: { email: true, push: false },
};

// ここに型 Notifications を書く
