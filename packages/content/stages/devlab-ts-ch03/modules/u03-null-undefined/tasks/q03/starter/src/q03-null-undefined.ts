// 問題
// プロフィールを扱う関数を5つ書く。すべて export し、引数と戻り値に型注釈を付ける。
// Profile 型は定義済み。
//
// 1. bioLength
//   引数: profile（Profile）
//   戻り値: number
//     bio がある → bio の文字数
//     bio がない → 0
//   条件: ?. と ?? を使う
//
// 2. departmentOf
//   引数: profile（Profile）
//   戻り値: string
//     部署がある → 部署名
//     会社か部署がない → "未設定"
//
// 3. companyLabel
//   引数: profile（Profile）
//   戻り値: string
//     会社と部署がある → "会社名（部署名）"
//     会社だけある → "会社名"
//     会社がない → "フリー"
//
// 4. findEmail
//   引数: emails（{ [name: string]: string }）
//   引数: name（string）
//   戻り値: string | null
//     name が emails にある → そのメールアドレス（空文字でもそのまま返す）
//     name が emails にない → null
//
// 5. profileRows
//   引数: profiles（readonly Profile[]）
//   引数: emails（{ [name: string]: string }）
//   戻り値: { label: string; complete: boolean }[]
//     profiles と同じ順で、1人につき1件。次の2つを入れる
//     label → 名前、companyLabel の結果、departmentOf の結果を " / " でつないだ文字列
//     complete → bioLength が 1 以上で、findEmail が null でなければ true。それ以外は false
//   例:
//     profiles: [{ name: "月", bio: "A", company: { name: "星", department: "開発" } }]
//     emails: { 月: "" }
//     結果: [{ label: "月 / 星（開発） / 開発", complete: true }]
//   （図は Web の問題ページにあります）
//
// 復習 問11、問18、問20、02章Q08問1、03章Q01問7、03章Q02問17

export type Profile = {
  name: string;
  bio?: string;
  company: { name: string; department?: string } | null;
};

export function bioLength() {}

export function departmentOf() {}

export function companyLabel() {}

export function findEmail() {}
