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
  /"hk:\/git\/github\.com\/MRDGH2821\/copier-mr-mise@v([^/]+)\/src\/hk-hooks\/MrHkHooks\.pkl"/g;
if ([...template.matchAll(pin)].length !== 1) {
  throw new Error(
    "Expected one matching mr-hk-hooks version pin in the hk template."
  );
}

await Bun.write(
  path,
  template.replace(
    pin,
    `"hk:/git/github.com/MRDGH2821/copier-mr-mise@v${version}/src/hk-hooks/MrHkHooks.pkl"`
  )
);
