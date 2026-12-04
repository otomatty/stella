// 問6 評価に使うモデルを固定する
//
// 在庫案内の回答を、CI と本番で同じ評価セットにかけるアプリです。起動側は `resolveRunConfig({ env, settings, promptVersion })` が返す `model` を Claude Code の `--model` に渡し、`record` を合格数と一緒に保存します。
//
// 障害の報告
//
// > 在庫案内の評価をやり直したら、同じコミットなのに合格数が変わりました。実行表にモデルもプロンプトの版もなく、前回の条件を指定して試せません。
//
// 証拠
//
// ```text
// settings.modelAlias=opus
// settings.pinnedModelId=claude-opus-5-5
// env  commit  評価セット  起動時のモデル指定  合格数  保存した record
// ci   8d1be4  stock-v3   --model opus        18/20   {"env":"ci"}
// ci   8d1be4  stock-v3   --model opus        16/20   {"env":"ci"}
// ```
//
// 直したあとの動き
//
// - `env` は `development`、`ci`、`production` のいずれかです。開発では `settings.modelAlias` を使います。
// - CI と本番では、設定済みの完全なモデル ID `settings.pinnedModelId` を使います。
// - `{ model, record }` を返し、`record` には `env`、起動に渡す値 `model`、評価に使うプロンプトの版 `promptVersion` を残します。
//
// CI で `settings.pinnedModelId` を別の完全な ID に変えた場合は、新しい ID が起動指定にも記録にも入ります。

export function resolveRunConfig({ env, settings }) {
  const model = settings.modelAlias;
  return { model, record: { env } };
}
