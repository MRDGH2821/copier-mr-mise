import { resolve } from "node:path";

/* jscpd:ignore-start */
const version = Bun.argv[2];
if (
  !version ||
  !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(version)
) {
  throw new Error("Pass the release version without the v prefix.");
}
/* jscpd:ignore-end */

const path = resolve(
  import.meta.dir,
  "../../plugins/copier-mr-mise/plugin.json"
);
const rawManifest: unknown = await Bun.file(path).json();
if (typeof rawManifest !== "object" || rawManifest === null) {
  throw new Error("Expected plugin.json to contain a JSON object.");
}
const manifest = Object.assign({}, rawManifest, { version });
await Bun.write(path, `${JSON.stringify(manifest, null, 2)}\n`);
