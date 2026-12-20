// 問題
// { [K in keyof T]: … } と書くと、T のすべてのプロパティについて、
// 値の型を作り変えた型を作れます（Mapped Types）。
// Partial や Readonly も、この書き方で作られています。次の型と関数を書いて export してください。
//
// 1. 型 Nullable<T>: T のすべてのプロパティの値を「元の型 | null」にした型
//
// 2. 型 Flags<T>: T のすべてのプロパティの値を boolean にした型
//
// 3. 型 Getters<T>: T のすべてのプロパティを、値を返す関数（() => 元の型）にした型
//
// 4. allFlags(obj, value): obj と同じキーを持ち、値がすべて value の Flags を返す。T はオブジェクトに限る
//    例: allFlags({ name: "山田", age: 30 }, true) → { name: true, age: true }
//    ヒント: Object.keys の結果は string[] なので、型を合わせるには工夫が要る。
//           結果のオブジェクトを Partial<Flags<T>> で作り、最後に必要な型にする方法などがある
//
// 5. toNullable(obj): obj と同じ中身の Nullable<T> を返す（コピーを返す）
//
// 追加する関数も同じファイルから export します。
// readMasked<T extends object, K extends keyof T>(obj: T, flags: Flags<T>, key: K): T[K] | null
// flags の指定された項目が true なら toNullable で得た値を、false なら null を返します。0や空文字も保持します。
//
// 復習 07章Q02問7、07章Q03問11、07章Q04問14、07章Q05問12、07章Q07問1

export type Nullable = unknown;
export type Flags = unknown;
export type Getters = unknown;

export function allFlags() {}

export function toNullable() {}
