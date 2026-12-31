// @ts-check
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightVersions from "starlight-versions";

// https://astro.build/config
export default defineConfig({
  srcDir: "./docs",
  publicDir: "./docs/public",
  outDir: "./dist",
  site: "https://mrdgh2821.github.io",
  base: "/copier-mr-mise",
  integrations: [
    starlight({
      plugins: [
        starlightVersions({
          versions: [{ slug: "0.44.0", label: "v0.44.0" }],
          current: { label: "v0.44.0" }
        })
      ],
      title: "MRDGH2821's Copier Mise Template",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/MRDGH2821/copier-mr-mise"
        }
      ],
      sidebar: [
        { label: "Home", slug: "index" },
        {
          label: "Tutorials",
          items: [
            {
              label: "Create Your First Project",
              slug: "tutorials/first-project"
            },
            {
              label: "Use the Agent Plugin",
              slug: "tutorials/using-agent-plugin"
            }
          ]
        },
        {
          label: "How-to Guides",
          items: [
            {
              label: "Configure the Capa AI Stack",
              slug: "how-to/configure-capa-ai"
            },
            {
              label: "Update an Existing Project",
              slug: "how-to/update-project"
            },
            {
              label: "Enable Optional Stacks",
              slug: "how-to/enable-optional-stacks"
            },
            {
              label: "Migrate from Zensical to Starlight",
              slug: "how-to/migrate-zensical-to-starlight"
            },
            { label: "Configure CI", slug: "how-to/configure-ci" },
            {
              label: "Work with hk Hooks and MegaLinter",
              slug: "how-to/hk-and-megalinter"
            },
            { label: "Bump a Release", slug: "how-to/bump-release" },
            {
              label: "Test and Sync Template Changes",
              slug: "how-to/maintain-template"
            }
          ]
        },
        {
          label: "Reference",
          items: [
            {
              label: "Copier Options and Tasks",
              slug: "reference/copier-options"
            },
            {
              label: "Tools, Tasks, and Hooks",
              slug: "reference/tooling-and-tasks"
            },
            {
              label: "Repository Layout",
              slug: "reference/repository-layout"
            }
          ]
        },
        {
          label: "Explanation",
          items: [
            {
              label: "How the Template Works",
              slug: "explanation/architecture"
            },
            {
              label: "Design of Optional Stacks",
              slug: "explanation/optional-stacks"
            }
          ]
        }
      ]
    })
  ]
});
