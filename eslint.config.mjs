import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
// import tailwindcss from "eslint-plugin-tailwindcss";
import prettierPlugin from "eslint-plugin-prettier";
import importPlugin from "eslint-plugin-import";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat();

export default defineConfig([
  // Next rules
  ...nextVitals,
  ...nextTs,

  // StandardJS rules
  ...compat.extends("standard"),

  // Import plugin (needed for import/order)
  {
    plugins: {
      import: importPlugin,
    },
    rules: {
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            ["parent", "sibling"],
            "index",
            "object",
          ],
          "newlines-between": "always",
          pathGroups: [
            {
              pattern: "@app/**",
              group: "external",
              position: "after",
            },
          ],
          pathGroupsExcludedImportTypes: ["builtin"],
          alphabetize: {
            order: "asc",
            caseInsensitive: true,
          },
        },
      ],
      "comma-dangle": "off",
    },
  },

  // TailwindCSS plugin
  // {
  //   plugins: {
  //     tailwindcss,
  //   },
  //   rules: {
  //     "tailwindcss/classnames-order": "warn",
  //     "tailwindcss/no-custom-classname": "off",
  //   },
  // },

  // Prettier (keep last in rules section)
  {
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      "prettier/prettier": "error",
    },
  },

  // TS-only overrides
  {
    files: ["**/*.ts", "**/*.tsx"],
    rules: {
      "no-undef": "off",
    },
  },

  // Ignores
  {
    ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"],
  },
]);
