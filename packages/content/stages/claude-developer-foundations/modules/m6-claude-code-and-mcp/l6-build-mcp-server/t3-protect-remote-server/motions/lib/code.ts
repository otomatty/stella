export const LINES = [
  "const token = bearerOf(req);",
  "if (!trustedIssuer(token)) return 401;",
  "if (isExpired(token)) return 401;",
  "",
  "return handle(req);",
];
export const AUDIENCE_LINE = "if (token.audience !== SELF) return 401;";
