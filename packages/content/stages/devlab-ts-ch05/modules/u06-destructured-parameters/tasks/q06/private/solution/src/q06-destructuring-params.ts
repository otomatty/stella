// 問題
// 引数を1つのオブジェクトで受け取り、引数の位置で分割代入する関数を書いてください。
// 例: function createUser({ name, age = 20 }: { name: string; age?: number }) { … }
// 省略できるプロパティは ? を付け、分割代入のところでデフォルト値を書く。戻り値には型注釈を付けること。
//
// 1. createUser({ name, age, role })
//    User を返す。age を省略したら 20、role を省略したら "member"
//
// 2. formatAddress({ zip, pref, city, line })
//    "〒100-0001 東京都千代田区千代田1-1" の形にする。zip は「100-0001」の形。line は省略できる（省略したら付けない）
//
// 3. searchQuery({ keyword, limit, sort })
//    "q=<keyword>&limit=<limit>&sort=<sort>" の形にする。limit を省略したら 10、sort を省略したら "new"。
//    sort は "new" か "popular"。keyword は encodeURIComponent で変換する

export type User = { name: string; age: number; role: "admin" | "member" };

export function createUser({
  name,
  age = 20,
  role = "member",
}: {
  name: string;
  age?: number;
  role?: "admin" | "member";
}): User {
  return { name, age, role };
}

export function formatAddress({
  zip,
  pref,
  city,
  line = "",
}: {
  zip: string;
  pref: string;
  city: string;
  line?: string;
}): string {
  return `〒${zip} ${pref}${city}${line}`;
}

export function searchQuery({
  keyword,
  limit = 10,
  sort = "new",
}: {
  keyword: string;
  limit?: number;
  sort?: "new" | "popular";
}): string {
  return `q=${encodeURIComponent(keyword)}&limit=${limit}&sort=${sort}`;
}

export function memberSearch({
  name,
  age = 20,
  role = "member",
  limit = 10,
}: {
  name: string;
  age?: number;
  role?: "admin" | "member";
  limit?: number;
}): { user: User; query: string } {
  const key = name.trim();
  if (key === "") {
    throw new Error("名前が必要です");
  }
  const user = createUser({ name: key, age, role });
  return {
    user,
    query: searchQuery({ keyword: user.name, limit, sort: role === "admin" ? "popular" : "new" }),
  };
}
