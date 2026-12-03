import { statSync } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";

const root = resolve(import.meta.dir, "../..");
const activeFile = Bun.argv[2];

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function isFile(path: string): boolean {
  return statSync(path, { throwIfNoEntry: false })?.isFile() ?? false;
}

if (!activeFile) fail("Open a repository file before running this task.");

const path = relative(root, resolve(root, activeFile));
if (!path || path === ".." || path.startsWith(`..${sep}`) || isAbsolute(path)) {
  fail("The active file must be inside this repository.");
}

const templatePrefix = `template${sep}`;
const fromTemplate = path.startsWith(templatePrefix);
const rootPath = fromTemplate
  ? path.slice(templatePrefix.length).replace(/\.jinja$/, "")
  : path;
const left = resolve(root, rootPath);
const right = fromTemplate
  ? resolve(root, path)
  : [
      resolve(root, "template", `${rootPath}.jinja`),
      resolve(root, "template", rootPath)
    ].find(isFile);

if (!isFile(left) || !right || !isFile(right)) {
  fail(`No root and template file pair found for ${path}.`);
}

const meld = Bun.which("meld") ?? fail("Install Meld or add it to PATH.");
const result = Bun.spawnSync([meld, left, right], {
  stdout: "inherit",
  stderr: "inherit"
});
process.exit(result.exitCode ?? 1);
