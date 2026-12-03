import { type CiRunCheck, type CiRunClaim, safeHttpsHref } from "@stella/shared/tasks/ci-run";
import { Check } from "@/lib/icons";

interface CiRunPanelProps {
  /** API が GitHub で確かめた結果 (`machine_check.ci`)。 */
  check: CiRunCheck | null | undefined;
  /** 拡張が控えた申告 (`local_result.ci`)。照合の記録が無いときに使う。 */
  claim: CiRunClaim | null | undefined;
}

/** 外へのリンク。https の URL だけをリンクにし、新しいタブで参照元を渡さずに開く。 */
const ExternalLink = ({ url }: { url: unknown }) => {
  const href = safeHttpsHref(url);
  const text = typeof url === "string" ? url : "(記録なし)";
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline break-all">
      {text}
    </a>
  ) : (
    <span className="break-all">{text}</span>
  );
};

function formatTime(value: string | null | undefined): string {
  const ms = value ? Date.parse(value) : Number.NaN;
  return Number.isFinite(ms) ? new Date(ms).toLocaleString("ja-JP") : "";
}

/**
 * CI と公開 (`ci-deploy`) の課題の、GitHub Actions の実行と公開先 (07 §5.5)。
 * 記録された実行と公開先のリンク、照合済みの実行の情報を出す。
 */
export const CiRunPanel = ({ check, claim }: CiRunPanelProps) => {
  const shown = check?.claim ?? claim;
  if (!shown) return null;
  const run = check?.run ?? null;
  const verified = check?.status === "verified";
  return (
    <section className="mt-3 rounded border border-border p-3 text-sm">
      <h3 className="font-semibold mb-1">CI の実行と公開先</h3>
      <ul className="list-disc pl-5">
        <li>
          実行: <ExternalLink url={shown.runUrl} />
        </li>
        <li>
          公開先: <ExternalLink url={shown.deployUrl} />
        </li>
        <li>
          手元のコミット: <code>{shown.commit ?? "(記録なし)"}</code>
        </li>
      </ul>
      {verified ? (
        <div className="mt-2">
          <p className="flex items-center gap-1 text-success">
            <Check size={13} />
            GitHub で照合済み
            <span className="text-ink-3 ml-1">{formatTime(check?.checkedAt)}</span>
          </p>
          <p className="text-ink-3 mt-1">
            課題のワークフロー: <code>{check?.workflow ?? "(指定なし)"}</code>
          </p>
          {run ? (
            <p className="text-ink-3">
              実行: <code>{run.workflowPath}</code> ・ {run.status ?? "?"} / {run.conclusion ?? "?"}{" "}
              ・ コミット <code>{run.headSha?.slice(0, 7) ?? "?"}</code>
              {run.headBranch ? (
                <>
                  {" "}
                  ・ ブランチ <code>{run.headBranch}</code>
                </>
              ) : null}
              {run.event ? ` ・ ${run.event}` : null}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
};
