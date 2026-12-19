// 問19 ROLE_LABELS からラベルを返す。引数の型は keyof typeof ROLE_LABELS
//     例: roleLabel("admin") → "管理者"
// 定義済みの定数は書き換えません。
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// groupRoles(people: readonly { name: string; role: keyof typeof ROLE_LABELS }[],
//   filter: (role: keyof typeof ROLE_LABELS) => boolean): string[]
// 該当する役割を持つ人だけを選びます。
// 役割が最初に出た順に、roleLabel とその役割の人の名前を「役割: 名前、名前」の形でまとめます。
// 各役割の名前は入力順です。
// 例　groupRoles([{name:"A",role:"member"},{name:"B",role:"admin"},{name:"C",role:"member"}],()=>true) →
//   ["一般: A、C","管理者: B"]
// 元の関数は function で宣言し、指定された値から typeof を使って直接型を作ります。
//
// 復習　問8、問13、問17、05章Q09問4、06章Q03問11、06章Q05問16

export const ROLE_LABELS = { admin: "管理者", member: "一般" } as const;

export function roleLabel() {}
