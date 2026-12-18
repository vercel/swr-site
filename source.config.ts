import {
  defineGeistdocsSourceConfig,
  geistdocsFrontmatterSchema,
  geistdocsMetaSchema,
} from "@vercel/geistdocs/source-config";
import { defineDocs } from "fumadocs-mdx/config";
import convert from "npm-to-yarn";

// You can customise Zod schemas for frontmatter and `meta.json` here
// see https://fumadocs.dev/docs/mdx/collections
const createCollection = (dir: string) =>
  defineDocs({
    dir,
    docs: {
      schema: geistdocsFrontmatterSchema,
      postprocess: {
        includeProcessedMarkdown: true,
      },
    },
    meta: {
      schema: geistdocsMetaSchema,
    },
  });

export const docs = createCollection("content/docs");
export const blog = createCollection("content/blog");
export const examples = createCollection("content/examples");

export default defineGeistdocsSourceConfig({
  mdxOptions: {
    remarkNpmOptions: {
      packageManagers: [
        ...(["npm", "pnpm", "yarn", "bun"] as const).map((name) => ({
          name,
          command: (cmd: string) => convert(cmd, name),
        })),
        {
          name: "vlt",
          command: (cmd: string) =>
            cmd
              .replace(/^npm (i|install)\b/, "vlt install")
              .replace(/^npx\b/, "vlx")
              .replace(/^npm\b/, "vlt"),
        },
      ],
    },
  },
});
