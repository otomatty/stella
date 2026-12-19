// 問題
// 型 Status、AppEvent、MaybeName と、関数 createSession、fetchUser は定義済みです。
// 次の型を、それぞれのユーティリティ型を使って作り、export してください。型を手で書き並べないこと。
//
// 1. 型 ActiveStatus: Status から "archived" と "deleted" を除いた型（Exclude）
// 2. 型 ClickEvent: AppEvent のうち、type が "click" のものだけ（Extract）
// 3. 型 Name: MaybeName から null と undefined を除いた型（NonNullable）
// 4. 型 Session: createSession の戻り値の型（ReturnType）
// 5. 型 FetchedUser: fetchUser の戻り値（Promise）が解決した後の値の型（Awaited と ReturnType）
//
// 6. isActive(status) を書く。ActiveStatus なら true。戻り値の型は status is ActiveStatus

export type Status = "draft" | "published" | "archived" | "deleted";
export type AppEvent = { type: "click"; x: number; y: number } | { type: "key"; key: string };
export type MaybeName = string | null | undefined;

export function createSession(userId: number) {
  return { userId, token: `t-${userId}`, expiresAt: 0 };
}

export async function fetchUser(id: number) {
  await Promise.resolve();
  return { id, name: "山田" };
}

export type ActiveStatus = Exclude<Status, "archived" | "deleted">;
export type ClickEvent = Extract<AppEvent, { type: "click" }>;
export type Name = NonNullable<MaybeName>;
export type Session = ReturnType<typeof createSession>;
export type FetchedUser = Awaited<ReturnType<typeof fetchUser>>;

export function isActive(status: Status): status is ActiveStatus {
  return status === "draft" || status === "published";
}

export function activeClicks(
  events: readonly { status: Status; event: AppEvent; user: FetchedUser }[],
): { session: Session; click: ClickEvent }[] {
  const out: { session: Session; click: ClickEvent }[] = [];
  for (const { status, event, user } of events) {
    if (isActive(status) && event.type === "click") {
      out.push({ session: createSession(user.id), click: event });
    }
  }
  return out;
}
