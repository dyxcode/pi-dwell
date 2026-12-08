const arxivHosts = new Set(["arxiv.org", "www.arxiv.org", "export.arxiv.org"]);
const paperPath =
  /^\/(abs|html)\/((?:\d{4}\.\d{4,5}|[A-Za-z]+(?:[.-][A-Za-z]+)*\/\d{7})(?:v[1-9]\d*)?)\/?$/u;

export function arxivPaper(input: string): { kind: "abs" | "html"; id: string } | undefined {
  const url = new URL(input);
  if (url.port || !arxivHosts.has(url.hostname)) return undefined;
  const match = paperPath.exec(url.pathname);
  const kind = match?.[1];
  const id = match?.[2];
  return id && (kind === "abs" || kind === "html") ? { kind, id } : undefined;
}

/** An unversioned link may resolve to its current revision, but not a different paper. */
export function sameArxivPaper(id: string, resolvedId: string): boolean {
  return id === resolvedId || id === resolvedId.replace(/v\d+$/u, "");
}
