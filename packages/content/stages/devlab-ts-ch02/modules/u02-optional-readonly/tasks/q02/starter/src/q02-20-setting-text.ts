// 問20 { darkMode（読み取り専用）, fontSize? } を「ダーク / 16px」の形にする。
// darkMode が false なら「ライト」、fontSize がなければ 16
//     例: settingText({ darkMode: true }) → "ダーク / 16px"
// 引数と戻り値には型注釈を付けます。
// 値が省略されている場合は、?? で補えます。
//
// 追加する関数も同じファイルから export します。
// applySetting(base: { readonly darkMode: boolean; fontSize?: number }, update: { darkMode?: boolean;
//   fontSize?: number }): { readonly darkMode: boolean; fontSize: number; label: string }
// 設定を新しく作り、切り替えと表示をまとめます。指定がない値は元の設定を継ぎ、
// 文字サイズが両方になければ16。サイズは整数で、8未満なら8、32超なら32に収めます。
// false と0は指定ありです。label は確定した設定を settingText に渡した結果です。入力は変えません。
// 例 applySetting({darkMode:true,fontSize:22},{darkMode:false,fontSize:0}) → {darkMode:false,
//   fontSize:8,label:"ライト / 8px"}
//
// 復習 問15、問18、問19、01章Q04問9、02章Q01問14

export function settingText() {}
