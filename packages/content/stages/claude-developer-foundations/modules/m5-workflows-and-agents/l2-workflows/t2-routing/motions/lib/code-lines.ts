export const code = {
  one: [
    "await client.messages.create({",
    '  model: "claude-opus-5-5",',
    "  max_tokens: 1024,",
    "  system: SYSTEM_ALL,",
    "  messages,",
    "});",
  ],
  route: [
    "const kind = await classify(inquiry);",
    "const route = routes[kind];",
    "await client.messages.create({",
    "  model: route.model,",
    "  max_tokens: 1024,",
    "  system: route.system,",
    "  messages,",
    "});",
  ],
};
