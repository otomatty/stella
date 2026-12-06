import { Buffer } from "node:buffer";
import { deflateRawSync, inflateRawSync } from "node:zlib";

export interface ZipEntry {
  path: string;
  data: Uint8Array;
}

const LOCAL_SIGNATURE = 0x04034b50;
const CENTRAL_SIGNATURE = 0x02014b50;
const END_SIGNATURE = 0x06054b50;
const LOCAL_SIZE = 30;
const CENTRAL_SIZE = 46;
const END_SIZE = 22;
const MAX_UINT16 = 0xffff;
const MAX_UINT32 = 0xffffffff;
const UTF8_FLAG = 1 << 11;
const DEFLATE = 8;
const DOS_DATE = (1 << 5) | 1; // 1980-01-01

const crcTable = Uint32Array.from({ length: 256 }, (_, index) => {
  let crc = index;
  for (let bit = 0; bit < 8; bit++) {
    crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return crc;
});

function crc32(data: Uint8Array): number {
  let crc = MAX_UINT32;
  for (const byte of data) {
    crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 0xff];
  }
  return (crc ^ MAX_UINT32) >>> 0;
}

function assertZipSize(size: number): void {
  if (size > MAX_UINT32) throw new Error("ZIP の合計サイズが 4 GB を超えています");
}

export function createZip(entries: readonly ZipEntry[]): Uint8Array {
  if (entries.length === 0) throw new Error("ZIP に入れるファイルがありません");
  if (entries.length > MAX_UINT16) throw new Error("ZIP のファイル数が 65,535 件を超えています");
  assertZipSize(entries.reduce((size, entry) => size + entry.data.byteLength, 0));

  const sorted = [...entries].sort((a, b) => {
    if (a.path === b.path) return 0;
    return a.path < b.path ? -1 : 1;
  });
  const localParts: Buffer[] = [];
  const centralParts: Buffer[] = [];
  let offset = 0;
  let centralSize = 0;
  let previous: string | undefined;

  for (const { path, data } of sorted) {
    if (
      path.includes("\\") ||
      path.includes("\0") ||
      /^[A-Za-z]:/.test(path) ||
      path.split("/").some((part) => part === "" || part === "." || part === "..")
    ) {
      throw new Error(`ZIP のパスが不正です: ${JSON.stringify(path)}`);
    }
    if (path === previous) throw new Error(`ZIP のパスが重複しています: ${path}`);
    previous = path;
    const name = Buffer.from(path, "utf8");
    if (name.length > MAX_UINT16) throw new Error(`ZIP のパスが長すぎます: ${path}`);

    const compressed = deflateRawSync(data);
    const nextOffset = offset + LOCAL_SIZE + name.length + compressed.length;
    centralSize += CENTRAL_SIZE + name.length;
    assertZipSize(nextOffset + centralSize + END_SIZE);

    const local = Buffer.alloc(LOCAL_SIZE);
    local.writeUInt32LE(LOCAL_SIGNATURE, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(UTF8_FLAG, 6);
    local.writeUInt16LE(DEFLATE, 8);
    local.writeUInt16LE(DOS_DATE, 12);
    local.writeUInt32LE(crc32(data), 14);
    local.writeUInt32LE(compressed.length, 18);
    local.writeUInt32LE(data.byteLength, 22);
    local.writeUInt16LE(name.length, 26);
    localParts.push(local, name, compressed);

    const central = Buffer.alloc(CENTRAL_SIZE);
    central.writeUInt32LE(CENTRAL_SIGNATURE, 0);
    central.writeUInt16LE(20, 4);
    // 必要なバージョンから名前の長さまでは、ローカルヘッダーと同じです。
    local.copy(central, 6, 4, 28);
    central.writeUInt32LE(offset, 42);
    centralParts.push(central, name);
    offset = nextOffset;
  }

  const end = Buffer.alloc(END_SIZE);
  end.writeUInt32LE(END_SIGNATURE, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...localParts, ...centralParts, end], offset + centralSize + END_SIZE);
}

function findEnd(zip: Buffer): number {
  const earliest = Math.max(0, zip.length - END_SIZE - MAX_UINT16);
  for (let end = zip.length - END_SIZE; end >= earliest; end--) {
    if (
      zip.readUInt32LE(end) === END_SIGNATURE &&
      end + END_SIZE + zip.readUInt16LE(end + 20) === zip.length
    ) {
      return end;
    }
  }
  throw new Error("ZIP の中央ディレクトリーの終端がありません");
}

export function readZip(zip: Uint8Array): ZipEntry[] {
  const bytes = Buffer.from(zip.buffer, zip.byteOffset, zip.byteLength);
  const end = findEnd(bytes);
  const count = bytes.readUInt16LE(end + 10);
  const centralStart = bytes.readUInt32LE(end + 16);
  const invalidCentral = "ZIP の中央ディレクトリーが不正です";
  if (
    count === 0 ||
    bytes.readUInt32LE(end + 4) !== 0 ||
    bytes.readUInt16LE(end + 8) !== count ||
    bytes.readUInt16LE(end + 20) !== 0 ||
    centralStart + bytes.readUInt32LE(end + 12) !== end
  ) {
    throw new Error(invalidCentral);
  }

  const entries: ZipEntry[] = [];
  let central = centralStart;
  let nextLocal = 0;
  for (let index = 0; index < count; index++) {
    const nameStart = central + CENTRAL_SIZE;
    if (nameStart > end || bytes.readUInt32LE(central) !== CENTRAL_SIGNATURE) {
      throw new Error(invalidCentral);
    }
    const nameLength = bytes.readUInt16LE(central + 28);
    const nameEnd = nameStart + nameLength;
    if (
      nameEnd > end ||
      bytes.readUInt32LE(central + 30) !== 0 ||
      bytes.readUInt16LE(central + 34) !== 0
    ) {
      throw new Error(invalidCentral);
    }
    const name = bytes.subarray(nameStart, nameEnd);
    const path = name.toString("utf8");
    const local = bytes.readUInt32LE(central + 42);
    const payload = local + LOCAL_SIZE + nameLength;
    const payloadEnd = payload + bytes.readUInt32LE(central + 20);
    if (
      local !== nextLocal ||
      payloadEnd > centralStart ||
      bytes.readUInt32LE(local) !== LOCAL_SIGNATURE ||
      bytes.readUInt16LE(local + 28) !== 0 ||
      !bytes.subarray(local + 4, local + 28).equals(bytes.subarray(central + 6, central + 30)) ||
      !bytes.subarray(local + LOCAL_SIZE, payload).equals(name) ||
      bytes.readUInt16LE(central + 8) !== UTF8_FLAG ||
      bytes.readUInt16LE(central + 10) !== DEFLATE
    ) {
      throw new Error(`ZIP のファイルヘッダーが不正です: ${path}`);
    }

    const size = bytes.readUInt32LE(central + 24);
    let data: Uint8Array;
    try {
      data = inflateRawSync(bytes.subarray(payload, payloadEnd), {
        maxOutputLength: Math.max(1, size),
      });
    } catch {
      throw new Error(`ZIP のファイルを展開できません: ${path}`);
    }
    if (data.byteLength !== size || crc32(data) !== bytes.readUInt32LE(central + 16)) {
      throw new Error(`ZIP のファイルのサイズまたは CRC-32 が一致しません: ${path}`);
    }
    entries.push({ path, data });
    central = nameEnd;
    nextLocal = payloadEnd;
  }
  if (central !== end || nextLocal !== centralStart) throw new Error(invalidCentral);
  return entries;
}
