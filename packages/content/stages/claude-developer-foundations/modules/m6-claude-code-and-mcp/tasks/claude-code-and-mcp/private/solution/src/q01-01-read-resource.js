const GUIDE_URI = "catalog://warehouse/categories";

export function readResource(uri, text) {
  if (uri !== GUIDE_URI) throw new Error("unknown_resource");
  return {
    resultType: "complete",
    contents: [{ uri, mimeType: "text/plain", text }],
  };
}
