export const SCRIPT = [
  "FILE=$(jq -r '.tool_input.file_path')",
  'if [[ "$FILE" == *".env"* ]]; then',
  '  echo "Blocked: $FILE" >&2',
  "  exit 2",
  "fi",
  "exit 0",
];
export const SCRIPT_CAPTION = ".claude/hooks/protect-files.sh";
