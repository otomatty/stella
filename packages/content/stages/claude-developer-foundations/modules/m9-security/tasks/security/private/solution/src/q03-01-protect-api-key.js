export function loadConfig(env, stage) {
  if (stage !== "development" && stage !== "production") {
    throw new Error("環境は development または production を指定してください");
  }
  const keyName =
    stage === "development"
      ? "ANTHROPIC_API_KEY_DEVELOPMENT"
      : "ANTHROPIC_API_KEY_PRODUCTION";
  const apiKey = env[keyName];
  if (!apiKey) {
    throw new Error(`${keyName} が設定されていません`);
  }
  return { stage, serviceName: "注文サポート", apiKey };
}

export function publicConfig(config) {
  return { stage: config.stage, serviceName: config.serviceName };
}

export function describeKey(key) {
  return key.length <= 4 ? "[非表示]" : `…${key.slice(-4)}`;
}
