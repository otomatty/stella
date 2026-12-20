// 問題
//   Pick<T, "a" | "b">: T から、指定したプロパティだけを取り出した型
//   Omit<T, "a" | "b">: T から、指定したプロパティを除いた型
// 型 User は定義済みです。次の型と関数を書いて export してください。
//
// 1. 型 PublicUser: User から password を除いた型（Omit）
//    toPublic(user): PublicUser を返す。返すオブジェクトに password を含めないこと
//
// 2. 型 UserSummary: User から id と name だけを取り出した型（Pick）
//    toSummary(user): UserSummary を返す
//
// 3. 型 NewUser: User から id と createdAt を除いた型
//    createUser(input, id, createdAt): NewUser に id と createdAt を足した User を返す
//
// 4. 型 UserUpdate: User の name と email だけを、どちらも省略できるようにした型（Partial と Pick
// を組み合わせる）
//    applyUpdate(user, update): 上書きした新しい User を返す
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// onboard(input: NewUser, id: number, createdAt: Date,
//   ...updates: UserUpdate[]): { summary: UserSummary; profile: PublicUser; changed: (keyof UserUpdate)[] }
// createUser で登録し、applyUpdate で順に更新します。最終値の toSummary と toPublic に加え、
// 初期値と最後で値が変わったキーだけを name、email の順で返します。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// PublicUser（Omit）、UserSummary（Pick）、NewUser（Omit）、UserUpdate（Partial・Pick）。
// 関数は function で宣言します。
//
// 復習 問10、問13、問14、07章Q01問16、07章Q02問14、07章Q03問11

export type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
};

export type PublicUser = unknown;
export type UserSummary = unknown;
export type NewUser = unknown;
export type UserUpdate = unknown;

export function toPublic() {}

export function toSummary() {}

export function createUser() {}

export function applyUpdate() {}
