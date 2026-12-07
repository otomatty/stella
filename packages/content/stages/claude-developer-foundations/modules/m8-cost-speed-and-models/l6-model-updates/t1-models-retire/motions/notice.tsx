// 文と動きの対応 (場面 → やりたいこと → 問い。設定・使う場所・予告を 1 枚で見せる)
// 0 「注文サポートの設定には、モデルの ID が 1 つ書いてあります。」設定の札と青い ID の札が出る。
// 1 「問い合わせの画面も、夜間のまとめ処理も、この ID を使っています。」使う場所が 2 つ、青い線で結ばれて出る。
// 2 「ある日、このモデルの廃止予告が届きました。」予告の札が出て、ピンクの枠で囲む。
// 3 「廃止の日までに、止めずに次のモデルへ移したいと思います。」設定の札の下に、紫の点線の「次のモデル」と矢印。
// 4 「何から手を付ければよいでしょうか。」「次のモデル」をピンクの枠で囲み、疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Card,
  colors,
  Focus,
  IdChip,
  Label,
  MailIcon,
  MoonIcon,
  OLD_ID,
  PhoneIcon,
  QuestionMark,
} from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Notice({ beats }: MotionProps) {
  const at = useBeats(beats);
  const config = progress(at(0), 0, 0.5);
  const users = progress(at(1), 0, 0.5);
  const mail = progress(at(2), 0, 0.5);
  const mailFocus = progress(at(2), 0.3, 0.3) * (1 - progress(at(3), 0, 0.2));
  const next = progress(at(3), 0.1, 0.5);
  const ask = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <path
        d="M 780 450 H 910 V 335 H 1040 M 910 450 V 565 H 1040"
        fill="none"
        stroke={colors.old}
        strokeWidth={6}
        strokeLinejoin="round"
        opacity={users}
      />
      <Card x={100} y={250} w={680} h={400} amount={config}>
        <Label x={140} y={312} fill={colors.mute}>
          注文サポートの設定
        </Label>
      </Card>
      <IdChip
        text={OLD_ID}
        x={440}
        y={420}
        fill={colors.old}
        font={32}
        amount={progress(at(0), 0.15, 0.4)}
      />
      <path
        d="M 440 462 V 518"
        stroke={colors.next}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray="10 8"
        opacity={next}
      />
      <path
        d="M 426 504 L 440 522 L 454 504"
        fill="none"
        stroke={colors.next}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={next}
      />
      <Appear x={440} y={575} amount={next}>
        <rect
          x={-150}
          y={-35}
          width={300}
          height={70}
          rx={12}
          fill="white"
          stroke={colors.next}
          strokeWidth={4}
          strokeDasharray="12 8"
        />
        <text y={11} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.next}>
          次のモデル
        </text>
      </Appear>
      <Focus x={290} y={540} width={300} height={70} amount={ask} />
      <QuestionMark x={690} y={575} amount={ask} />
      <Card x={1040} y={250} w={720} h={170} amount={users}>
        <PhoneIcon x={1135} y={335} />
        <Label x={1230} y={347} size={36}>
          問い合わせの画面
        </Label>
      </Card>
      <Card x={1040} y={480} w={720} h={170} amount={users}>
        <MoonIcon x={1135} y={565} />
        <Label x={1230} y={577} size={36}>
          夜間のまとめ処理
        </Label>
      </Card>
      <Card x={360} y={720} w={1200} h={200} amount={mail}>
        <MailIcon x={460} y={820} />
        <Label x={560} y={795} size={38} weight={700}>
          モデルの廃止予告
        </Label>
      </Card>
      <IdChip text={OLD_ID} x={798} y={862} fill={colors.old} font={30} amount={mail} />
      <Focus x={360} y={720} width={1200} height={200} amount={mailFocus} radius={24} />
    </Stage>
  );
}
