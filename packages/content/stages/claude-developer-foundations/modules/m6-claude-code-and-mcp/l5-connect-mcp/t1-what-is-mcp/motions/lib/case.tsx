import { Box, colors } from "./parts";

/** 問題と答えの左側にいる、これから作るアプリ。 */
export function CaseView({
  app = 1,
  linked = 0,
  frame = 0,
}: {
  app?: number;
  linked?: number;
  frame?: number;
}) {
  return (
    <g>
      <Box
        x={420}
        y={750}
        w={460}
        h={170}
        color={colors.app}
        title="配送担当のアプリ"
        amount={app}
        dashed={linked < 0.5}
        frame={frame}
      />
      <g opacity={linked}>
        <path
          d="M 420 665 L 420 415"
          stroke={colors.server}
          strokeWidth={6}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 400 440 L 420 412 L 440 440"
          stroke={colors.server}
          strokeWidth={6}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

export const lines = [
  ["MCP に対応したアプリにして、", "いまのサーバーにつなぐ"],
  ["配送担当のアプリ専用に、", "注文の仕組みへの接続を作る"],
  ["アプリの数に合わせて、", "注文状況サーバーを作り直す"],
];
