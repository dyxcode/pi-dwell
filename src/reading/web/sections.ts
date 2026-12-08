import {
  type ArticleSection,
  type ExtractedDocument,
  MAX_READ_CHARACTERS,
  MAX_SECTIONS,
  MAX_SECTION_TITLE_CHARACTERS,
} from "./read-types.ts";

/** Slice the exact extracted characters, including descendants of the selected heading. */
export function sliceSection(
  document: Pick<ExtractedDocument, "text" | "sectionTree">,
  index: number,
  maxCharacters: number,
): { text: string; truncated: boolean } | undefined {
  const section = document.sectionTree?.[index];
  if (
    !section ||
    !Number.isInteger(maxCharacters) ||
    maxCharacters < 1 ||
    maxCharacters > MAX_READ_CHARACTERS
  )
    return undefined;
  const stop = Math.min(section.end, section.start + maxCharacters);
  const excerpt: string[] = [];
  let position = 0;
  for (const point of document.text) {
    if (position >= stop) break;
    if (position >= section.start) excerpt.push(point);
    position++;
  }
  return { text: excerpt.join(""), truncated: stop < section.end };
}

export function isSectionTree(value: unknown, text: string): value is ArticleSection[] {
  if (!Array.isArray(value) || value.length < 1 || value.length > MAX_SECTIONS) return false;
  let length = 0;
  for (const _ of text) length++;
  let previousStart = -1;
  const entries: unknown[] = value;
  for (const entry of entries) {
    if (
      typeof entry !== "object" ||
      entry === null ||
      !("title" in entry && "level" in entry && "start" in entry && "end" in entry)
    )
      return false;
    const { title, level, start, end } = entry;
    if (
      typeof title !== "string" ||
      !title.trim() ||
      [...title].length > MAX_SECTION_TITLE_CHARACTERS ||
      typeof level !== "number" ||
      !Number.isInteger(level) ||
      level < 1 ||
      level > 6 ||
      typeof start !== "number" ||
      !Number.isInteger(start) ||
      start <= previousStart ||
      typeof end !== "number" ||
      !Number.isInteger(end) ||
      end <= start ||
      end > length
    )
      return false;
    previousStart = start;
  }
  return true;
}
