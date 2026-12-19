// このファイルは書き換えないでください
import source from "../src/q02-20-pet-dog.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { PetDog, Animal } from "../src/q02-20-pet-dog";

test("問20 PetDog", () => {
  expect(new PetDog("ポチ").speak()).toBe("ポチ: ワン");
  // @ts-expect-error name は protected なので外からは見えない
  expectTypeOf<PetDog>().toHaveProperty("name");
});

test("状態の変化と境界", () => {
  class NamedDog extends PetDog {
    read(): string {
      return this.name;
    }
  }
  const dog = new NamedDog("ハナ");
  expect(dog).toBeInstanceOf(Animal);
  expect(dog.read()).toBe("ハナ");
  const seen: string[] = [];
  const r = dog.respond(
    (s) => {
      seen.push(s);
      return s !== "海";
    },
    " 山 ",
    "",
    "海",
    "月",
  );
  expect(r).toStrictEqual(["山 → ハナ: ワン", "月 → ハナ: ワン"]);
  expect(seen).toStrictEqual(["山", "海", "月"]);
  r.pop();
  dog.history().pop();
  expect(dog.respond(() => true, "山")).toStrictEqual(["山 → ハナ: ワン"]);
  expect(dog.history()).toStrictEqual(["山 → ハナ: ワン", "月 → ハナ: ワン", "山 → ハナ: ワン"]);
  expect(new PetDog("空").history()).toStrictEqual([]);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Animal").protectedReadonly).toBe(true);
  expect(concrete(source, "PetDog").parent).toBe("Animal");
  expect(concrete(source, "PetDog").privateFields).toBeGreaterThanOrEqual(1);
});
