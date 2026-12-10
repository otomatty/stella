import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseD1Config } from "./lib/d1-remote.js";
import { retireLegacyWebWorker } from "./lib/legacy-web-retire.js";

try {
  const config = readFileSync(join(import.meta.dirname, "../wrangler.toml"), "utf8");
  const { accountId } = parseD1Config(config, "stella-db");
  const configured = (config.split(/^\[/m)[0] ?? "").match(/^\s*account_id\s*=\s*"(.+?)"/m)?.[1];
  if (accountId !== configured) throw new Error("Cloudflare account does not match STELLA config");
  const result = await retireLegacyWebWorker(accountId, process.env.CLOUDFLARE_API_TOKEN ?? "");
  console.log(result === "deleted" ? "stella-web を削除した。" : "stella-web はもう無い。");
} catch (error) {
  console.error(error instanceof Error ? error.message : "Legacy web Worker retirement failed");
  process.exitCode = 1;
}
