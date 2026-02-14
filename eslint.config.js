import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import globals from "globals";
import unicorn from "eslint-plugin-unicorn";
import prettierPluginRecommended from "eslint-plugin-prettier/recommended";
import importPlugin from "eslint-plugin-import";
import rules from "./config/rules.js";
import readIgnorePatterns from "./config/read-ignore-patterns.js";

// Files to read ignore patterns from
// lower <-- priority --> higher
const ignoreFiles = [".gitignore", ".eslintignore"];
const ignores = readIgnorePatterns(ignoreFiles);

/** @type {import("eslint").FlatConfig[]} */
export default [
    // Global ignores (must be a standalone object with only 'ignores')
    {
        ignores
    },

    // Base recommended configs from plugins
    js.configs.recommended,
    stylistic.configs.recommended,
    unicorn.configs.recommended,

    // Global settings for all files
    {
        languageOptions: {
            globals: globals.node
        },
        plugins: {
            import: importPlugin
        },
        settings: {
            "import/resolver": {
                typescript: {
                    alwaysTryTypes: true,
                    project: "./tsconfig.json"
                },
                node: true
            }
        }
    },

    // TypeScript files
    {
        files: ["**/*.ts", "**/*.tsx"],
        languageOptions: {
            parser: tsParser,
            parserOptions: {
                ecmaVersion: "latest",
                sourceType: "module"
            }
        },
        plugins: {
            "@typescript-eslint": tsPlugin
        },
        rules: tsPlugin.configs.recommended.rules
    },

    // Unit test files (by jest convention)
    {
        files: [
            "**/*.test.ts",
            "**/*.spec.ts",
            "**/*.test.js",
            "**/*.spec.js"
        ],
        languageOptions: {
            globals: {
                ...globals.node,
                ...globals.jest
            }
        },
        rules: {
            // Allow dev dependencies in test files
            "import/no-extraneous-dependencies": "off"
        }
    },

    // Prettier integration (must be after other rules so it can override them)
    prettierPluginRecommended,

    // Yuba's custom rules
    // (must be last so it can override all previous settings).
    ...rules
];
