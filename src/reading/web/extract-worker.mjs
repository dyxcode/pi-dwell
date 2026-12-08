import { parentPort, workerData } from "node:worker_threads";
import { JSDOM, VirtualConsole } from "jsdom";
import { Readability } from "@mozilla/readability";

/** @typedef {import("./read-types.ts").ExtractedDocument} ExtractedDocument */
/** @type {{bytes: Uint8Array, url: string, contentType: string, arxiv?: "abs" | "html", maxElements: number, maxSections: number, maxSectionTitle: number, maxAbstract: number}} */
const input = workerData;
/** @type {JSDOM | undefined} */
let dom;

class ExtractionError extends Error {
  /** @param {import("./read-types.ts").ReadErrorCode} code @param {string} message */
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

/** @param {string} text */
function cleanText(text) {
  // Remove terminal control sequences while preserving ordinary text formatting.
  // biome-ignore lint/suspicious/noControlCharactersInRegex: These control characters are the sanitizer's explicit target.
  return text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
}
/** @param {string | null | undefined} value @param {number} [max] */
function metadata(value, max = 1_000) {
  return value?.trim() ? [...cleanText(value.trim())].slice(0, max).join("") : undefined;
}

/** @param {string} text */
function pointLength(text) {
  let length = 0;
  for (const _ of text) length++;
  return length;
}

const blocks = new Set([
  "ADDRESS",
  "ARTICLE",
  "BLOCKQUOTE",
  "BR",
  "DIV",
  "DL",
  "DT",
  "DD",
  "FIGURE",
  "FIGCAPTION",
  "HR",
  "LI",
  "P",
  "PRE",
  "SECTION",
  "TR",
]);

/** Project text and measure headings in the same traversal, never by searching for a title.
 * @param {Element} root */
function articleText(root) {
  /** @type {import("./read-types.ts").ArticleSection[]} */
  const sections = [];
  /** @type {import("./read-types.ts").ArticleSection[]} */
  const open = [];
  /** @type {{ title: string, level: number } | undefined} */
  let heading;
  const chunks = [];
  let offset = 0;
  let boundary = false;
  const walker = root.ownerDocument.createTreeWalker(root, 5); // SHOW_ELEMENT | SHOW_TEXT
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.nodeType === 1) {
      const element = /** @type {Element} */ (node);
      const level = /^H[1-6]$/u.test(element.tagName) ? Number(element.tagName[1]) : 0;
      if (level || blocks.has(element.tagName)) boundary = true;
      if (level) {
        const title = metadata(element.textContent?.replace(/\s+/gu, " "), input.maxSectionTitle);
        heading =
          title && !element.closest(".ltx_title_document, .ltx_abstract, .abstract")
            ? { title, level }
            : undefined;
      }
      continue;
    }
    let text = cleanText(node.nodeValue ?? "");
    if (!offset || boundary) {
      if (!text.trim()) continue;
      if (!node.parentElement?.closest("pre")) text = text.trimStart();
      if (offset) {
        chunks.push("\n\n");
        offset += 2;
      }
      boundary = false;
    }
    if (heading && text) {
      while (open.length) {
        const parent = open.at(-1);
        if (!parent || parent.level < heading.level) break;
        parent.end = offset;
        open.pop();
      }
      if (sections.length < input.maxSections) {
        const section = { ...heading, start: offset, end: offset };
        open.push(section);
        sections.push(section);
      }
      heading = undefined;
    }
    chunks.push(text);
    offset += pointLength(text);
  }
  const raw = chunks.join("");
  const text = raw.trimEnd();
  const end = offset - pointLength(raw.slice(text.length));
  for (const section of open) section.end = end;
  return { text, ...(sections.length ? { sectionTree: sections } : {}) };
}

/** @param {Element | null} element */
function readAbstract(element) {
  if (!element) return undefined;
  const copy = /** @type {Element} */ (element.cloneNode(true));
  for (const label of copy.querySelectorAll(
    ".ltx_title_abstract, h1, h2, h3, h4, h5, h6, script, style, template",
  ))
    label.remove();
  const text = cleanText(copy.textContent ?? "")
    .replace(/^\s*abstract\s*:\s*/iu, "")
    .replace(/\s+/gu, " ")
    .trim();
  return text || undefined;
}

try {
  /** @type {ExtractedDocument} */
  let result;
  const mime = input.contentType.split(";", 1)[0]?.trim().toLowerCase();
  if (mime !== "text/html") {
    const charset = /charset\s*=\s*["']?([^\s;"']+)/i.exec(input.contentType)?.[1] ?? "utf-8";
    let text;
    try {
      text = cleanText(new TextDecoder(charset, { fatal: true }).decode(input.bytes));
    } catch {
      throw new ExtractionError(
        "UNSUPPORTED_ENCODING",
        "Could not decode the page's declared text encoding.",
      );
    }
    if (!text.trim())
      throw new ExtractionError("NO_READABLE_CONTENT", "The page contains no readable text.");
    if (input.arxiv)
      throw new ExtractionError("UNSUPPORTED_CONTENT", "An arXiv paper page must be HTML.");
    result = { contentKind: "plain-text", text, warnings: [] };
  } else {
    // No runScripts, resource loader, browser state or console forwarding.
    dom = new JSDOM(Buffer.from(input.bytes), {
      url: input.url,
      contentType: input.contentType,
      virtualConsole: new VirtualConsole(),
    });
    const document = dom.window.document;
    if (document.getElementsByTagName("*").length > input.maxElements) {
      throw new ExtractionError(
        "PARSE_ERROR",
        "The page exceeds the 30,000-element parsing limit.",
      );
    }
    const title = document.title.toLowerCase();
    const bodyText = document.body?.textContent ?? "";
    const loginForm = document.querySelector('input[type="password"]') !== null;
    const accessHint =
      /(?:sign in|log in|subscribe) to (?:read|continue|unlock)|登录后|登录以|订阅后/i.test(
        bodyText,
      );
    const challenge = /verify you are human|just a moment|security check|安全验证|人机验证/i.test(
      title,
    );
    /** @type {string[]} */
    const warnings = [];
    if (challenge || (bodyText.length < 1_000 && (loginForm || accessHint))) {
      throw new ExtractionError(
        "ACCESS_REQUIRED",
        "This appears to be a login, subscription or verification page. Browser access may be required.",
      );
    }
    if (loginForm || accessHint)
      warnings.push(
        "The page contains access-related prompts; the extracted article may be a preview.",
      );
    if (/enable javascript|please turn on javascript|请启用.*javascript/i.test(bodyText)) {
      warnings.push("The page requests JavaScript; dynamic content may be missing.");
    }
    const abstractElement = document.querySelector(
      ".ltx_abstract, blockquote.abstract, section.abstract, [role='doc-abstract']",
    );
    const abstractBody = readAbstract(abstractElement);
    const abstract = metadata(abstractBody, input.maxAbstract);
    if (input.arxiv === "abs") {
      if (!abstractBody || !abstract)
        throw new ExtractionError("NO_READABLE_CONTENT", "No arXiv abstract was extracted.");
      const paperTitle = metadata(
        document.querySelector("h1.title")?.textContent?.replace(/^\s*title\s*:\s*/iu, "") ||
          document.title,
      );
      result = {
        contentKind: "extracted-article",
        text: abstractBody,
        abstract,
        warnings,
        ...(paperTitle ? { title: paperTitle } : {}),
      };
    } else if (input.arxiv === "html") {
      const paper = document.querySelector(".ltx_document");
      for (const node of paper?.querySelectorAll(
        "nav, script, style, template, .ltx_TOC, .ltx_page_navbar",
      ) ?? [])
        node.remove();
      // An error or abstract-only document must not pass as full paper HTML.
      const hasBody =
        paper &&
        Array.from(paper.querySelectorAll(".ltx_para, p")).some(
          (element) => !abstractElement?.contains(element) && !!element.textContent?.trim(),
        );
      if (!paper || !hasBody)
        throw new ExtractionError("NO_READABLE_CONTENT", "No arXiv paper body was extracted.");
      const paperTitle = metadata(
        paper.querySelector(".ltx_title_document")?.textContent || document.title,
      );
      result = {
        contentKind: "extracted-article",
        ...articleText(paper),
        warnings,
        ...(abstract ? { abstract } : {}),
        ...(paperTitle ? { title: paperTitle } : {}),
      };
    } else {
      const article = new Readability(document, {
        maxElemsToParse: input.maxElements,
        charThreshold: 200,
        serializer: (element) => element,
      }).parse();
      const body = article?.content ? articleText(article.content) : undefined;
      if (!article || !body || body.text.length < 80) {
        throw new ExtractionError(
          "NO_READABLE_CONTENT",
          "No substantial article text was extracted. The page may need browser rendering.",
        );
      }
      const extractedTitle = metadata(article.title);
      const byline = metadata(article.byline);
      const publishedAt = metadata(article.publishedTime, 256);
      result = {
        contentKind: "extracted-article",
        ...body,
        warnings,
        ...(abstract ? { abstract } : {}),
        ...(extractedTitle ? { title: extractedTitle } : {}),
        ...(byline ? { byline } : {}),
        ...(publishedAt ? { publishedAt } : {}),
      };
    }
  }
  parentPort?.postMessage({ ok: true, result });
} catch (error) {
  const safe =
    error instanceof ExtractionError
      ? error
      : new ExtractionError("PARSE_ERROR", "Could not extract readable content from the page.");
  parentPort?.postMessage({ ok: false, code: safe.code, message: safe.message });
} finally {
  dom?.window.close();
  parentPort?.close();
}
