import type { Choice } from "./kit";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["在庫の照会を MCP サーバーに", "まとめ、三つのアプリで使う"] },
  { id: "B", lines: ["在庫の照会を、Anthropic の", "サーバーツールに任せる"] },
  { id: "C", lines: ["在庫の最新値を、各アプリの", "Skill の本文に書く"] },
];
