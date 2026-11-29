import type { MotionProps } from "../../../../../../../remotion/motions";
import { Badge, CaptureCrop, colors, pink, progress, Stage, useBeats } from "./lib/shared";

const routes = [
  "1 回だけ試して決める",
  "数回試して、見つけた問題だけを直す",
  "結果を条件で採点し、点数で決める",
];
const rows = [350, 520, 705];
const criteria = [
  { label: "おわびを入れる", left: 1250, total: "3 回中 2 回" },
  { label: "2 文で書く", left: 1530, total: "3 回中 0 回" },
];

export default function CheckMany({ beats }: MotionProps) {
  const at = useBeats(beats);
  const focus = progress(at(5), 0, 0.8);
  const table = progress(at(5), 0.65, 0.5);
  return (
    <Stage>
      <div style={{ opacity: 1 - focus }}>
        <svg width={1920} height={960} style={{ position: "absolute", inset: 0 }}>
          <text x={960} y={200} textAnchor="middle" fontSize={40}>
            指示を書いたあと
          </text>
          {routes.map((route, index) => (
            <path
              key={route}
              d={"M960 230 V270 H" + (380 + index * 580) + " V335 l-12 -16 m12 16 l12 -16"}
              fill="none"
              stroke={index === 2 ? colors[1] : colors[2]}
              strokeWidth={5}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - progress(at(0), index * 0.15)}
            />
          ))}
        </svg>
        {routes.slice(0, 2).map((route, index) => (
          <div
            key={route}
            style={{
              position: "absolute",
              left: 130 + index * 580,
              top: 365,
              width: 490,
              fontSize: 38,
              lineHeight: 1.5,
              opacity: progress(at(0), index * 0.15),
            }}
          >
            {route}
            <div
              style={{
                marginTop: 28,
                fontSize: 30,
                color: colors[2],
                whiteSpace: "nowrap",
                opacity: progress(at(index === 0 ? 2 : 4)),
              }}
            >
              {index === 0 ? (
                <>
                  1 回目だけでは、
                  <br />
                  おわびの抜けに気づけない
                </>
              ) : (
                <>
                  まだ見ていない返信で、
                  <br />
                  また崩れる
                </>
              )}
            </div>
          </div>
        ))}
        <div
          style={{
            position: "absolute",
            left: 130,
            top: 670,
            opacity: progress(at(1)) * (1 - progress(at(3))),
          }}
        >
          <Badge index={0} />
          <div style={{ position: "absolute", left: 210, top: 0 }}>
            <CaptureCrop index={0} scale={1.2} highlight={progress(at(2))} />
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 1290 - 1160 * focus,
          top: 365 - 195 * focus,
          width: 490 + 1200 * focus,
          fontSize: 38 + 6 * focus,
          lineHeight: 1.5,
          color: colors[1],
          fontWeight: 700,
          opacity: progress(at(0), 0.3),
        }}
      >
        {routes[2]}
      </div>
      <div style={{ opacity: table }}>
        <svg width={1920} height={960} style={{ position: "absolute", inset: 0 }}>
          {[335, 505, 690, 845].map((y) => (
            <path key={y} d={"M130 " + y + " H1790"} stroke="#DDDDE2" strokeWidth={2} />
          ))}
          {[1240, 1520].map((x) => (
            <path key={x} d={"M" + x + " 260 V895"} stroke="#DDDDE2" strokeWidth={2} />
          ))}
        </svg>
        <div
          style={{ position: "absolute", left: 300, top: 275, fontSize: 36, whiteSpace: "nowrap" }}
        >
          返信
        </div>
        {criteria.map(({ label, left, total }, column) => (
          <div
            key={label}
            style={{
              position: "absolute",
              left,
              top: 275,
              width: 250,
              textAlign: "center",
              whiteSpace: "nowrap",
            }}
          >
            <div style={{ fontSize: 30 }}>{label}</div>
            <div
              style={{
                position: "absolute",
                top: 575,
                width: 250,
                fontSize: 34,
                fontWeight: 700,
                color: column === 1 ? pink : colors[1],
                opacity: progress(at(5), 2.2, 0.4),
              }}
            >
              {total}
            </div>
          </div>
        ))}
        {rows.map((top, index) => {
          const mark = progress(at(5), 1.2 + index * 0.3, 0.4);
          return (
            <div key={colors[index]} style={{ position: "absolute", left: 130, top }}>
              <Badge index={index} />
              <div style={{ position: "absolute", left: 170, top: 0 }}>
                <CaptureCrop index={index} scale={0.95} highlight={mark} />
              </div>
              {criteria.map(({ label, left }, column) => {
                const passed = column === 0 && index < 2;
                return (
                  <div
                    key={label}
                    style={{
                      position: "absolute",
                      left: left - 130,
                      top: 10,
                      width: 250,
                      textAlign: "center",
                      fontSize: 64,
                      color: passed ? colors[index] : pink,
                      opacity: mark,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {passed ? "✓" : "✗"}
                  </div>
                );
              })}
            </div>
          );
        })}
        <div
          style={{
            position: "absolute",
            left: 130,
            top: 850,
            fontSize: 28,
            whiteSpace: "nowrap",
            opacity: progress(at(5), 2.2, 0.4),
          }}
        >
          撮影した 3 件の結果
        </div>
        <div
          style={{
            position: "absolute",
            left: 130,
            top: 910,
            fontSize: 30,
            lineHeight: "40px",
            whiteSpace: "nowrap",
            opacity: progress(at(6)),
          }}
        >
          {at(7) < 0
            ? "「2 文で」は、3 回とも守られていない"
            : "1 回の結果ではなく、何回かの結果で決める"}
        </div>
      </div>
    </Stage>
  );
}
