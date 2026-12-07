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
const manifest = (await Bun.file(path).json()) as { version: string };
manifest.version = version;
await Bun.write(path, `${JSON.stringify(manifest, null, 2)}\n`);
