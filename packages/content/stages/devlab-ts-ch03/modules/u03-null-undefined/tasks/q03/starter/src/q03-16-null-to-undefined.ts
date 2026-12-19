// 問16 null なら undefined に変える
//     例: nullToUndefined(null) → undefined
// 引数と戻り値に型注釈を付ける。
// ?? で、値がない場合を扱う。
//
// 追加する関数も同じファイルから export します。
// preferredEmail(record: { primary: string | null; backup?: string }): string | undefined
// primary を nullToUndefined で変換し、なければ backup を使います。どちらもなければ undefined、
// 選ばれた文字列は前後の空白を除きます。空文字も選択済みとして扱います。
// 例　preferredEmail({primary:null,backup:" x "}) → "x"
//
// 復習　問3、問11、問14、02章Q02問3、03章Q01問12

export function nullToUndefined() {}
