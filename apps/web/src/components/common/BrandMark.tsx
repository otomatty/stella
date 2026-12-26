import type { SVGProps } from "react";

/**
 * STELLA の「五つのかけら」の正本。512×512 の座標を証明書、起動画面、Web アイコンで共有する。
 * `apps/vscode/media/icon.svg` も同じ座標を使い、24px の枠に合わせて余白を詰めた一色のマークを描く。
 */
export const BRAND_MARK_MAIN_PATH =
  "M256 253 194.9 168.9 256 53 317.1 168.9Z M271.9 301.8 370.8 334 389.4 463.6 271.9 405.8Z M240.1 301.8 240.1 405.8 122.6 463.6 141.2 334Z M230.3 271.7 131.4 303.8 40.1 209.9 169.2 187.5Z";
export const BRAND_MARK_ACCENT_PATH = "M281.7 271.7 342.8 187.5 471.9 209.9 380.6 303.8Z";

export const BrandMark = ({
  mono = false,
  ...props
}: SVGProps<SVGSVGElement> & { mono?: boolean }) => {
  const accent = mono ? "currentColor" : "#F5B32E";
  return (
    <svg viewBox="0 0 512 512" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path
        d={BRAND_MARK_MAIN_PATH}
        fill="currentColor"
        stroke="currentColor"
        strokeWidth={16}
        strokeLinejoin="round"
      />
      <path
        d={BRAND_MARK_ACCENT_PATH}
        fill={accent}
        stroke={accent}
        strokeWidth={16}
        strokeLinejoin="round"
      />
    </svg>
  );
};
