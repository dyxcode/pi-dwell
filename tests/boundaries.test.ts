import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const source = fileURLToPath(new URL("../src/", import.meta.url));

for (const domain of ["memory", "reading"]) {
  test(`${domain} source does not import another Dwell module`, async () => {
    const root = resolve(source, domain);
    const files = (await readdir(root, { recursive: true })).filter((name) =>
      /\.[cm]?[jt]s$/.test(name),
    );
    assert.ok(files.length > 0, `${domain} source must exist`);
    for (const name of files) {
      const file = resolve(root, name);
      const { importedFiles, referencedFiles } = ts.preProcessFile(
        await readFile(file, "utf8"),
        true,
        true,
      );
      for (const { fileName } of [...importedFiles, ...referencedFiles]) {
        if (!fileName.startsWith(".") && !isAbsolute(fileName)) continue;
        const outside = relative(root, resolve(dirname(file), fileName));
        assert.ok(
          outside !== ".." && !outside.startsWith(`..${sep}`) && !isAbsolute(outside),
          `${domain}/${name} imports ${fileName} outside its module`,
        );
      }
    }
  });
}
