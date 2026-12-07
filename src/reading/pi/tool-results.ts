import { Type } from "typebox";

export const localResultSchema = Type.Object(
  {
    source: Type.String(),
    modelAccess: Type.Union([Type.Literal("local-display-only"), Type.Literal("titles-only")]),
    count: Type.Integer(),
    status: Type.String(),
    message: Type.String(),
    decisionId: Type.Optional(Type.String()),
    titles: Type.Optional(Type.Array(Type.String({ maxLength: 120 }), { maxItems: 10 })),
    references: Type.Optional(
      Type.Array(
        Type.Object(
          { itemId: Type.String(), versionId: Type.String() },
          { additionalProperties: false },
        ),
        { maxItems: 20 },
      ),
    ),
    sourceIssues: Type.Optional(
      Type.Array(
        Type.Object(
          { source: Type.String({ maxLength: 200 }), message: Type.String({ maxLength: 200 }) },
          { additionalProperties: false },
        ),
        { maxItems: 20 },
      ),
    ),
  },
  { additionalProperties: false },
);

/** Keep untrusted titles and diagnostics plain before returning them to chat. */
export function cleanDisplayText(text: string): string {
  // biome-ignore lint/suspicious/noControlCharactersInRegex: Strip embedded ANSI control sequences.
  const withoutCsi = text.replace(/\u001b\[[0-?]*[ -/]*[@-~]/g, "");
  // biome-ignore lint/suspicious/noControlCharactersInRegex: Strip embedded OSC control sequences.
  const withoutOsc = withoutCsi.replace(/\u001b\][^\u0007]*(?:\u0007|\u001b\\)/g, "");
  // biome-ignore lint/suspicious/noControlCharactersInRegex: Preserve tabs and line breaks in plain text.
  return withoutOsc.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/g, "");
}

/** Receipts contain status, references and diagnostics, never article bodies. */
export function receipt(
  source: string,
  count: number,
  message: string,
  extra: {
    status: string;
    decisionId?: string;
    titles?: string[];
    references?: { itemId: string; versionId: string }[];
    sourceIssues?: { source: string; message: string }[];
  },
) {
  const sourceIssues = extra.sourceIssues?.slice(0, 20).map(({ source, message }) => ({
    source: Array.from(cleanDisplayText(source)).slice(0, 200).join(""),
    message: Array.from(cleanDisplayText(message)).slice(0, 200).join(""),
  }));
  const result = {
    source,
    modelAccess:
      extra.titles === undefined ? ("local-display-only" as const) : ("titles-only" as const),
    count,
    status: extra.status,
    message,
    ...(extra.decisionId === undefined ? {} : { decisionId: extra.decisionId }),
    ...(extra.titles === undefined ? {} : { titles: extra.titles }),
    ...(extra.references === undefined ? {} : { references: extra.references }),
    ...(sourceIssues === undefined ? {} : { sourceIssues }),
  };
  return {
    content: [{ type: "text" as const, text: JSON.stringify(result) }],
    structuredContent: result,
    details: result,
  };
}
