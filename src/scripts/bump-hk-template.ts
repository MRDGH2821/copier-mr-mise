import { resolve } from "node:path";

const version = Bun.argv[2];
if (
  !version ||
  !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(version)
) {
  throw new Error("Pass the release version without the v prefix.");
}

const path = resolve(import.meta.dir, "../../template/.config/hk.pkl.jinja");
const template = await Bun.file(path).text();
const pin =
  /\/releases\/download\/v([^/]+)\/mr-hk-hooks@\1(?=#\/MrHkHooks\.pkl")/g;
if ([...template.matchAll(pin)].length !== 1) {
  throw new Error(
    "Expected one matching mr-hk-hooks version pin in the hk template."
  );
}

await Bun.write(
  path,
  template.replace(pin, `/releases/download/v${version}/mr-hk-hooks@${version}`)
);
