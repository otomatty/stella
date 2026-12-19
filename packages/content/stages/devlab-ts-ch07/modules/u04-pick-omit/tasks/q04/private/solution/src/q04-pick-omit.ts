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
// 4. 型 UserUpdate: User の name と email だけを、どちらも省略できるようにした型（Partial と Pick を組み合わせる）
//    applyUpdate(user, update): 上書きした新しい User を返す
// 引数と戻り値に型注釈を付けます。

export type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
};

export type PublicUser = Omit<User, "password">;
export type UserSummary = Pick<User, "id" | "name">;
export type NewUser = Omit<User, "id" | "createdAt">;
export type UserUpdate = Partial<Pick<User, "name" | "email">>;

export function toPublic(user: User): PublicUser {
  return { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt };
}

export function toSummary(user: User): UserSummary {
  return { id: user.id, name: user.name };
}

export function createUser(input: NewUser, id: number, createdAt: Date): User {
  return { ...input, id, createdAt };
}

export function applyUpdate(user: User, update: UserUpdate): User {
  return { ...user, ...update };
}

export function onboard(
  input: NewUser,
  id: number,
  createdAt: Date,
  ...updates: UserUpdate[]
): { summary: UserSummary; profile: PublicUser; changed: (keyof UserUpdate)[] } {
  const first = createUser(input, id, createdAt);
  let current = first;
  for (const update of updates) {
    current = applyUpdate(current, update);
  }
  const keys: (keyof UserUpdate)[] = ["name", "email"];
  return {
    summary: toSummary(current),
    profile: toPublic(current),
    changed: keys.filter((k) => first[k] !== current[k]),
  };
}
