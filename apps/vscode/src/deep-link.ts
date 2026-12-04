export function isExtensionUriPath(path: string, name: "link" | "task"): boolean {
  return path === `/${name}` || path === name;
}

export function parseLinkCode(query: string): string | undefined {
  return new URLSearchParams(query).get("code") || undefined;
}
