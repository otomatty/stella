import { ErrorBox, ResponseSheet, ScreenBox } from "./flow";

/** 確認の問題と答えで共通の、左側の状況の図。x=100..1200。 */
export function CaseView({
  sheet = 1,
  empty = 1,
  text = "",
  error = 0,
  idle = 0,
}: {
  sheet?: number;
  empty?: number;
  text?: string;
  error?: number;
  idle?: number;
}) {
  return (
    <g>
      <ResponseSheet x={520} y={260} content={0} amount={sheet} />
      <ScreenBox x={330} y={640} amount={1} empty={empty} text={text} />
      <ErrorBox x={800} y={640} amount={error} idle={idle} />
    </g>
  );
}
