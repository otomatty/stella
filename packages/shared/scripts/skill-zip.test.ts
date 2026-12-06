import { Buffer } from "node:buffer";
import { spawnSync } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { createZip, readZip, type ZipEntry } from "./skill-zip";

const entries: ZipEntry[] = [
  { path: "skill/本文.txt", data: new TextEncoder().encode("見本の本文") },
  { path: "skill/empty.txt", data: new Uint8Array() },
  { path: "skill/sub/repeat.txt", data: new Uint8Array(48 * 1024).fill(65) },
];

it("日本語の名前、空のファイル、繰り返しの多いファイルを展開できる", () => {
  const zip = createZip(entries);
  expect(zip.byteLength).toBeLessThan(entries[2].data.byteLength);
  expect(readZip(zip).map(({ path, data }) => ({ path, data: new Uint8Array(data) }))).toEqual([
    entries[1],
    entries[2],
    entries[0],
  ]);
});

it("入力の順番が違っても同じ ZIP を作る", () => {
  expect(createZip(entries)).toEqual(createZip([...entries].reverse()));
});

it("ZIP の署名と終端のファイル数を書き込む", () => {
  const zip = Buffer.from(createZip(entries));
  expect([...zip.subarray(0, 4)]).toEqual([0x50, 0x4b, 0x03, 0x04]);
  const end = zip.length - 22;
  expect(zip.readUInt32LE(end)).toBe(0x06054b50);
  expect(zip.readUInt16LE(end + 8)).toBe(entries.length);
  expect(zip.readUInt16LE(end + 10)).toBe(entries.length);
});

it.each(["", "/skill/file", "skill\\file", "skill/./file", "skill/../file", "skill/"])(
  "不正なパス %j を拒む",
  (path) => {
    expect(() => createZip([{ path, data: new Uint8Array() }])).toThrow("パスが不正");
  },
);

it("重複するパスを拒む", () => {
  expect(() => createZip([entries[0], entries[0]])).toThrow("パスが重複");
});

it("ファイルが 0 件のときは拒む", () => {
  expect(() => createZip([])).toThrow("ファイルがありません");
});

it("65,535 件を超えるファイルを拒む", () => {
  expect(() => createZip(Array<ZipEntry>(65_536).fill(entries[0]))).toThrow("65,535 件");
});

it("合計が 4 GB を超えるデータを拒む", () => {
  const data = new Uint8Array(1024 * 1024);
  const large = Array.from({ length: 4097 }, (_, index) => ({ path: `skill/${index}`, data }));
  expect(() => createZip(large)).toThrow("4 GB");
});

it.each([
  { field: "CRC-32", localOffset: 14, centralOffset: 16 },
  { field: "展開後のサイズ", localOffset: 22, centralOffset: 24 },
])("$field の食い違いを拒む", ({ localOffset, centralOffset }) => {
  const zip = Buffer.from(createZip([entries[0]]));
  const central = zip.readUInt32LE(zip.length - 22 + 16);
  const value = zip.readUInt32LE(localOffset) + 1;
  zip.writeUInt32LE(value, localOffset);
  zip.writeUInt32LE(value, central + centralOffset);
  expect(() => readZip(zip)).toThrow("サイズまたは CRC-32 が一致しません");
});

const hasUnzip = spawnSync("which", ["unzip"], { stdio: "ignore" }).status === 0;

it.skipIf(!hasUnzip)("unzip -t が成功する", async () => {
  const temp = await mkdtemp(join(tmpdir(), "stella-skill-zip-"));
  try {
    const output = join(temp, "skill.zip");
    await writeFile(output, createZip(entries));
    const tested = spawnSync("unzip", ["-t", output], { encoding: "utf8" });
    expect(tested.status, tested.stdout + tested.stderr).toBe(0);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});
