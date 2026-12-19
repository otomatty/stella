import source from "../src/e02-utility-types.ts?raw";
import { typeOperators } from "./syntax";
import { describe, expect, expectTypeOf, test } from "vitest";
import {
  type ActiveStatus,
  type ClickEvent,
  type FetchedUser,
  type Name,
  type Session,
  isActive,
  activeClicks,
  type Status,
  type AppEvent,
  fetchUser,
  createSession,
} from "../src/e02-utility-types";

describe("型", () => {
  test("ActiveStatus と ClickEvent", () => {
    expectTypeOf<ActiveStatus>().toEqualTypeOf<"draft" | "published">();
    expectTypeOf<ClickEvent>().toEqualTypeOf<{ type: "click"; x: number; y: number }>();
  });

  test("Name、Session、FetchedUser", () => {
    expectTypeOf<Name>().toEqualTypeOf<string>();
    expectTypeOf<Session>().toEqualTypeOf<{ userId: number; token: string; expiresAt: number }>();
    expectTypeOf<FetchedUser>().toEqualTypeOf<{ id: number; name: string }>();
  });
});

describe("isActive", () => {
  test("draft と published なら true", () => {
    expect(isActive("draft")).toBe(true);
    expect(isActive("published")).toBe(true);
    expect(isActive("archived")).toBe(false);
  });

  test("型ガード関数になっている", () => {
    expectTypeOf(isActive).guards.toEqualTypeOf<ActiveStatus>();
  });
});

test("activeClicks の確認", async () => {
  expectTypeOf(activeClicks).toEqualTypeOf<
    (
      events: readonly { status: Status; event: AppEvent; user: FetchedUser }[],
    ) => { session: Session; click: ClickEvent }[]
  >();
  const user = await fetchUser(0);
  const click: ClickEvent = { type: "click", x: 3, y: 2 };
  expect(
    activeClicks([
      { status: "published", event: click, user },
      { status: "deleted", event: click, user },
      { status: "draft", event: { type: "key", key: "a" }, user },
    ]),
  ).toStrictEqual([{ session: createSession(0), click }]);
  expect(activeClicks([{ status: "archived", event: click, user }])).toStrictEqual([]);
  expect(activeClicks([])).toStrictEqual([]);
});

test("指定された型の作り方を確認する", () => {
  const tagsActiveStatus = typeOperators(source, "ActiveStatus");
  expect(tagsActiveStatus, "ActiveStatus").toContain("Exclude");
  const tagsClickEvent = typeOperators(source, "ClickEvent");
  expect(tagsClickEvent, "ClickEvent").toContain("Extract");
  const tagsName = typeOperators(source, "Name");
  expect(tagsName, "Name").toContain("NonNullable");
  const tagsSession = typeOperators(source, "Session");
  expect(tagsSession, "Session").toContain("ReturnType");
  expect(tagsSession, "Session").toContain("typeof createSession");
  const tagsFetchedUser = typeOperators(source, "FetchedUser");
  expect(tagsFetchedUser, "FetchedUser").toContain("ReturnType");
  expect(tagsFetchedUser, "FetchedUser").toContain("Awaited");
  expect(tagsFetchedUser, "FetchedUser").toContain("typeof fetchUser");
});
