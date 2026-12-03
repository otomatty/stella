// 問3 型 SettingKey を、定数 SETTINGS のキーとして作る（keyof typeof SETTINGS）
//
// 入力: 定義済みの定数 SETTINGS
// 出力: export する型 SettingKey。SETTINGS のキーのユニオン型（"theme" | "fontSize" | "beta"）と同じになる
// 例:
//   const k: SettingKey = "theme"  // 代入できる
//   const k: SettingKey = "color"  // 代入できない
// 条件:
//   - キーを手で書き並べず、SETTINGS の型から作る

export const SETTINGS = { theme: "light", fontSize: 14, beta: false };

// ここに型 SettingKey を書く
