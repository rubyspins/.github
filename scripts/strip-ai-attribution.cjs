// Removes the lines AI coding tools add to a pull request description: "Generated with/by
// Claude Code" footers, Co-Authored-By lines for Claude, and claude.ai session links. A
// separator (---) left at the end is removed too. Everything else stays as written.
const ATTRIBUTION = [
  /^[\s_*>]*(🤖\s*)?generated (with|by)\s+\[?claude(\s+code)?\]?(\([^)]*\))?[\s.!_*]*$/i,
  /^\s*co-authored-by:.*(claude|@anthropic\.com).*$/i,
  /^[\s_*>]*(claude code session:?\s*)?<?https:\/\/claude\.ai\/code\/\S*>?[\s_*]*$/i,
]

function strip(body) {
  const text = body ?? ""
  const lines = text.split(/\r?\n/)
  const kept = lines.filter((line) => !ATTRIBUTION.some((pattern) => pattern.test(line)))
  if (kept.length === lines.length) return text
  while (kept.length > 0 && /^\s*(---+|\*\*\*+|___+)?\s*$/.test(kept[kept.length - 1])) kept.pop()
  return kept.join(text.includes("\r\n") ? "\r\n" : "\n")
}

module.exports = { strip }
