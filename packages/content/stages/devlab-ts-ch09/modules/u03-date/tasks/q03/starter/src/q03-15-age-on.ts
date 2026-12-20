// 問15 誕生日 birthday の人の、today の時点の満年齢を返す（誕生日の当日に1つ増える）
//     例: ageOn(2000年4月2日, 2026年4月1日) → 25
// 引数と戻り値に型注釈を付けます。
// Date では月を 0〜11（1月が 0）で数えます。
// ローカル時刻の年月日は getFullYear()、getMonth()、getDate() で取り出します。
// 引数の Date は変更しません。
// この演習では2月29日生まれの人は平年の3月1日に1つ増えるものとします。
//
// 追加する関数も同じファイルから export します。
// ageGroups(people: readonly { id: number; birthday: Date }[], today: Date): Map<number, number>
// 同じ ID は最初の1件を使い、ageOn で求めた満年齢ごとに人数を数えます。キーは初出順です。
//
// 復習 問11、問12、問14、08章Q02問3、09章Q01問11、09章Q02問18

export function ageOn() {}
