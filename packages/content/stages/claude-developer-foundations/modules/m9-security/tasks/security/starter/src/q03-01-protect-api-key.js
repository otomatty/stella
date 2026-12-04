// 問3 注文サポートの API キー漏れを直す
//
// 注文サポートのサーバーは、起動時に loadConfig(env, stage) で設定を作ります。注文の問い合わせを受けると、サーバーがその設定のキーで Claude を呼びます。画面には publicConfig(config) の結果を返し、起動ログには describeKey(key) の結果を記録します。
//
// 障害の報告
//
// > ブラウザーの開発者ツールで、設定の応答に API キーが見えました。開発環境から試しに注文を 1 件問い合わせると、本番の問い合わせと同じ欄の使用量が増えました。起動ログに出たキーの末尾も、開発と本番で同じでした。
//
// 証拠（値は演習用です）
//
// ```text
// 画面が受け取った設定の JSON（開発）
// {"stage":"development","serviceName":"注文サポート","apiKey":"fake-shared-X777"}
//
// サーバーの起動ログ
// 09:00 stage=development key=…X777
// 09:01 stage=production key=…X777
//
// 使用量の画面（同じ時間帯に各環境から 1 件ずつ送った直後）
// ワークスペース=orders-dev   キー名=orders-dev      リクエスト増分=0
// ワークスペース=orders-prod  キー名=orders-prod     リクエスト増分=0
// ワークスペース=orders-old   キー名=orders-shared   リクエスト増分=2
//
// 設定の抜粋（個別キーの末尾）
// development  ANTHROPIC_API_KEY_DEVELOPMENT  D111
// production   ANTHROPIC_API_KEY_PRODUCTION   P222
// ```
//
// 直したあとの動き
//
// - loadConfig は、stage が development なら ANTHROPIC_API_KEY_DEVELOPMENT、production なら ANTHROPIC_API_KEY_PRODUCTION の値を使い、サーバー用の { stage, serviceName, apiKey } を返します。
// - 選んだ環境変数が未設定か空文字なら、起動時にその変数名を含むエラーを投げます。共用キーや別の環境のキーで代用しません。
// - publicConfig は、画面で使う { stage, serviceName } だけを返します。
// - describeKey は「…」にキーの末尾 4 文字を続けた文字列を返します。4 文字以下なら「[非表示]」を返します。
//
// 画面が使う 2 項目のほかに社内メモが設定に入っていても、画面には返しません。キーがちょうど 4 文字の場合もログでは非表示にします。

export function loadConfig(env, stage) {
  if (stage !== "development" && stage !== "production") {
    throw new Error("環境は development または production を指定してください");
  }
  const keyName = "ANTHROPIC_API_KEY";
  const apiKey = env[keyName];
  if (!apiKey) {
    throw new Error(`${keyName} が設定されていません`);
  }
  return { stage, serviceName: "注文サポート", apiKey };
}

export function publicConfig(config) {
  return { ...config };
}

export function describeKey(key) {
  return key.length <= 4 ? "[非表示]" : `…${key.slice(-4)}`;
}
