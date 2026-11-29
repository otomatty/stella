export type CaptureMetadata = Record<string, { browser?: { tab: string; address: string } }>;

/** 組の名前ではなく、実際に描く窓の枠を返す。art は窓にしない。 */
export function viewChrome(
  image: string,
  images: CaptureMetadata = {},
): "web" | "vscode" | "plain" | undefined {
  if (!/^(shot|clip):/.test(image)) return undefined;
  const group = image.slice(5).split("/")[0];
  if (images[image]?.browser) return "web";
  if (group === "web" || group === "vscode") return group;
  return "plain";
}
