// Pin the HTML, not the regenerated ebook or its plain-text counterpart: its page anchors and note calls are part of the citation.
export const ID = "french-history";
export const FILE = "47969-h.htm";
export const URL = "https://www.gutenberg.org/files/47969/47969-h/47969-h.htm";
export const SHA = "b0321f2c354518eb8633d99dee0c801311756f7411155adb992251c30550483f";
export const PIN = {
  reader: ID, sources: { [FILE]: [URL, SHA] },
  mirrors: { [FILE]: ["https://mirrors.xmission.com/gutenberg/4/7/9/6/47969/47969-h/47969-h.htm"] },
} as const;
