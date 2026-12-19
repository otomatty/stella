// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { portNumber, type Port, usablePort } from "../src/q01-15-port-number";
test("問15 portNumber", () => {
  expectTypeOf<Port>().toEqualTypeOf<number | string>();
  expect(portNumber("8080")).toBe(8080);
  expect(portNumber(3000)).toBe(3000);
  expectTypeOf(portNumber).parameters.toEqualTypeOf<[Port]>();
  expectTypeOf(portNumber).returns.toEqualTypeOf<number>();
});

test("usablePort の確認", () => {
  expect(usablePort(" 0080 ")).toBe(80);
  expect(usablePort(65535)).toBe(65535);
  expect(usablePort("80x")).toBe("無効");
  expect(usablePort(0)).toBe("無効");
  expect(usablePort(65536)).toBe("無効");
  expect(usablePort(1.1)).toBe("無効");
  expectTypeOf(usablePort).toEqualTypeOf<(port: Port) => number | "無効">();
});
