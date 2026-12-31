// 問16 優先するメールアドレスを選ぶ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. nullToUndefined
//   引数: value（string | null）
//   戻り値: string | undefined
//     value が文字列 → value
//     value が null → undefined
//   条件: ?? を使う
//
// 2. preferredEmail
//   引数: record（{ primary: string | null; backup?: string }）※ primary が優先、backup が予備
//   戻り値: string | undefined
//     primary が文字列（空文字も含む） → 前後の空白を除いた primary
//     primary が null で backup がある → 前後の空白を除いた backup
//     primary が null で backup がない → undefined
//   条件: primary の変換に nullToUndefined を使う
//   例: preferredEmail({ primary: "", backup: "z" }) → ""
//
// 復習 問3、問11、問14、02章Q02問3、03章Q01問12

export function nullToUndefined() {}
