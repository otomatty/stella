import { type ArrowSpec, C, type NodeSpec } from "./diagram";

const ROW = { req: 130, orch: 300, sub: 480, work: 660, synth: 850 };

export const req = (b: number, text: string): NodeSpec => ({
  id: "req",
  x: 1380,
  y: ROW.req,
  w: 440,
  h: 100,
  text: ["依頼", text],
  color: C.ink,
  b,
});
export const orch = (b: number): NodeSpec => ({
  id: "orch",
  x: 1380,
  y: ROW.orch,
  w: 440,
  h: 80,
  text: ["orchestrate"],
  color: C.violet,
  solid: true,
  b,
});
export const synth = (b: number): NodeSpec => ({
  id: "synth",
  x: 1380,
  y: ROW.synth,
  w: 440,
  h: 80,
  text: ["synthesize"],
  color: C.violet,
  solid: true,
  b,
});

/** 直す所の札。xs は列の中心。 */
export const subs = (b: number, names: string[], xs: number[]): NodeSpec[] =>
  names.map((name, i) => ({
    id: `s${i}`,
    x: xs[i],
    y: ROW.sub,
    w: 210,
    h: 80,
    text: [name],
    color: C.amber,
    b,
  }));
export const workers = (b: number, xs: number[]): NodeSpec[] =>
  xs.map((x, i) => ({
    id: `w${i}`,
    x,
    y: ROW.work,
    w: 210,
    h: 80,
    text: ["work"],
    color: C.blue,
    solid: true,
    b,
  }));

export const reqToOrch = (b: number): ArrowSpec => ({
  from: [1380, 185],
  to: [1380, 255],
  color: C.ink,
  b,
});
export const orchToSubs = (b: number, xs: number[]): ArrowSpec[] =>
  xs.map((x) => ({ from: [1380 + (x - 1380) * 0.35, 345], to: [x, 435], color: C.ink, b }));
export const subsToWorkers = (b: number, xs: number[]): ArrowSpec[] =>
  xs.map((x) => ({ from: [x, 525], to: [x, 615], color: C.ink, b }));
export const workersToSynth = (b: number, xs: number[]): ArrowSpec[] =>
  xs.map((x) => ({ from: [x, 705], to: [1380 + (x - 1380) * 0.35, 805], color: C.ink, b }));

export const X3 = [1170, 1400, 1630];
export const X2 = [1280, 1520];
