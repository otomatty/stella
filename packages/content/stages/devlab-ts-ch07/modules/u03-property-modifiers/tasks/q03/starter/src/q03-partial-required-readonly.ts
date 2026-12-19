// 問題
// ユーティリティ型を使うと、ある型をもとに、少しだけ違う型を作れます。
//   Partial<T>: すべてのプロパティを省略できるようにした型
//   Required<T>: すべてのプロパティを省略できないようにした型
//   Readonly<T>: すべてのプロパティを読み取り専用にした型
// 型 Profile は定義済みです。
//
// 1. updateProfile(profile, patch) を書く。patch は Partial<Profile>。patch で上書きした新しい Profile を返す
//
// 2. completeProfile(draft) を書く。draft は Partial<Profile>。
// すべてそろっていれば Required<Profile> として返す。
//    足りないものがあれば、name、email、bio、
// age の順で最初に見つかったものについて "<名前> がありません" の Error を投げる
//
// 3. freezeProfile(profile) を書く。コピーを Object.freeze して、Readonly<Profile> として返す
//
// 4. changedKeys(before, after) を書く。値が違うプロパティ名を、name、email、bio、age の順で並べて返す。
//    戻り値は (keyof Profile)[]
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// publishProfile(draft: Partial<Profile>, patches: readonly Partial<Profile>[]): {
//   profile: Readonly<Required<Profile>>; changes: (keyof Profile)[][] }
// completeProfile で最初の下書きがそろっていることを確認します。updateProfile で変更を順に適用し、
// 各回について直前からの changedKeys を記録して、最後に freezeProfile した値を返します。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// updateProfile（Partial）、completeProfile（Partial・Required）、freezeProfile（Readonly）。
// 関数は function で宣言します。
//
// 復習　問11、問12、問20、07章Q01問14、07章Q02問14

export type Profile = { name: string; email: string; bio: string; age: number };

export function updateProfile() {}

export function completeProfile() {}

export function freezeProfile() {}

export function changedKeys() {}
