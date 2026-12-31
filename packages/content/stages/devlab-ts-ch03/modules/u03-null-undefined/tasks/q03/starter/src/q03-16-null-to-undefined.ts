// 問16 null なら undefined に変える
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `nullToUndefined`
//
// 文字列か `null` を受け取ります。`null` なら `undefined`、文字列ならそのまま返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 値がない場合は `??` で扱う
//
// **例**
//
// ```ts
// nullToUndefined(null)
// → undefined
// ```
//
// ## 2. `preferredEmail`
//
// 連絡に使うメールアドレスを1つ選んで返します。
//
// ```ts
// preferredEmail(record: { primary: string | null; backup?: string }): string | undefined
// ```
//
// 1. `primary` を `nullToUndefined` で変換し、値があればそれを選びます。
// 2. なければ `backup` を選びます。
// 3. どちらもなければ `undefined` を返します。
//
// - 選んだ文字列は、前後の空白を除いて返します。
// - 空の文字列も「値がある」として選びます。
//
// **例**
//
// ```ts
// preferredEmail({ primary: null, backup: " x " })
// → "x"
// ```
//
// 復習 問3、問11、問14、02章Q02問3、03章Q01問12

export function nullToUndefined() {}
