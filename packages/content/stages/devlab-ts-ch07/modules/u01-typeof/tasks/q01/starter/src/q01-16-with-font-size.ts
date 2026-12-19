// 問16 settings の fontSize だけを変えた新しい設定を返す。設定の型は typeof SETTINGS
//     例: withFontSize(SETTINGS, 18).fontSize → 18
// 定義済みの定数は書き換えません。
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// changeSettings(settings: typeof SETTINGS, size: number, patch: { email?: boolean;
//   push?: boolean }): typeof SETTINGS
// サイズが8〜48の整数なら withFontSize で設定を更新し、通知は指定された項目だけを上書きします。
// 範囲外や整数以外なら Error です。通知もコピーし、元は変えません。
// 元の関数は function で宣言し、指定された値から typeof を使って直接型を作ります。
//
// 復習　問10、問12、問14、06章Q02問8、06章Q03問12

export const SETTINGS = {
  theme: "light",
  fontSize: 14,
  notifications: { email: true, push: false },
};

export function withFontSize() {}
