// 問題
// ユーティリティ型を使うと、ある型をもとに、少しだけ違う型を作れます。
//   Partial<T>: すべてのプロパティを省略できるようにした型
//   Required<T>: すべてのプロパティを省略できないようにした型
//   Readonly<T>: すべてのプロパティを読み取り専用にした型
// 型 Profile は定義済みです。
//
// 1. updateProfile(profile, patch) を書く。patch は Partial<Profile>。patch で上書きした新しい Profile を返す
//
// 2. completeProfile(draft) を書く。draft は Partial<Profile>。すべてそろっていれば Required<Profile> として返す。
//    足りないものがあれば、name、email、bio、age の順で最初に見つかったものについて "<名前> がありません" の Error を投げる
//
// 3. freezeProfile(profile) を書く。コピーを Object.freeze して、Readonly<Profile> として返す
//
// 4. changedKeys(before, after) を書く。値が違うプロパティ名を、name、email、bio、age の順で並べて返す。
//    戻り値は (keyof Profile)[]
// 引数と戻り値に型注釈を付けます。

export type Profile = { name: string; email: string; bio: string; age: number };

const KEYS: readonly (keyof Profile)[] = ["name", "email", "bio", "age"];

export function updateProfile(profile: Profile, patch: Partial<Profile>): Profile {
  return { ...profile, ...patch };
}

export function completeProfile(draft: Partial<Profile>): Required<Profile> {
  const { name, email, bio, age } = draft;
  if (name === undefined) {
    throw new Error("name がありません");
  }
  if (email === undefined) {
    throw new Error("email がありません");
  }
  if (bio === undefined) {
    throw new Error("bio がありません");
  }
  if (age === undefined) {
    throw new Error("age がありません");
  }
  return { name, email, bio, age };
}

export function freezeProfile(profile: Profile): Readonly<Profile> {
  return Object.freeze({ ...profile });
}

export function changedKeys(before: Profile, after: Profile): (keyof Profile)[] {
  return KEYS.filter((key) => before[key] !== after[key]);
}

export function publishProfile(
  draft: Partial<Profile>,
  patches: readonly Partial<Profile>[],
): { profile: Readonly<Required<Profile>>; changes: (keyof Profile)[][] } {
  let current = completeProfile(draft);
  const changes: (keyof Profile)[][] = [];
  for (const patch of patches) {
    const next = updateProfile(current, patch);
    changes.push(changedKeys(current, next));
    current = next;
  }
  return { profile: freezeProfile(current), changes };
}
