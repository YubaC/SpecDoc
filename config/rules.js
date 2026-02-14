/**
 * @file Yuba Technology shared ESLint config (flat style)
 *
 * This file provides a shared ESLint configuration for flat config style.
 * It requires a valid `.prettierrc` file in the project root and Node.js
 * ESM environment.
 *
 * If `.prettierrc` is missing or lacks numeric `tabWidth`/`printWidth`,
 * a SyntaxError will be thrown.
 *
 * The config loads Prettier settings, enforces formatting, import order,
 * TypeScript best practices, and code safety.
 *`
 * @requires .prettierrc (project root)
 * @throws {SyntaxError} if .prettierrc is missing or lacks required fields
 *
 * @example
 * import baseConfig from './eslint.base.js';
 * import overrides from './rules.js';
 * export default [...baseConfig, ...overrides];
 *
 * @copyright 2026 Yuba Technology contributors
 * @license GPL-3.0-or-later
 */

import path from "node:path";
import prettier from "prettier";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import importPlugin from "eslint-plugin-import";

// Resolve Prettier configuration from .prettierrc
const prettierConfigPath = path.join(process.cwd(), ".prettierrc");
const prettierOptions = await prettier.resolveConfig(prettierConfigPath, {
    editorconfig: true
});

if (!prettierOptions) {
    throw new SyntaxError(
        "Failed to load Prettier configuration.\n" +
            "Please ensure that a valid .prettierrc file exists " +
            "in the project root and includes the necessary options."
    );
}

if (
    typeof prettierOptions.tabWidth !== "number" ||
    typeof prettierOptions.printWidth !== "number"
) {
    throw new SyntaxError(
        "Lack of required Prettier options in configuration file.\n" +
            "Please ensure that .prettierrc includes " +
            "both 'tabWidth' and 'printWidth' fields with numeric values."
    );
}

/** @type {import("eslint").Linter.Config} */
export default [
    {
        // This object is intended to be appended at the END of
        // `eslint.config.js`, so its rules override earlier settings
        // (including prettier recommended).
        plugins: {
            "@typescript-eslint": tsPlugin,
            import: importPlugin
        },
        rules: {
            /* -----------------------------
             * Formatting (driven by Prettier)
             * --------------------------- */
            indent: [
                "error",
                prettierOptions.tabWidth,
                { MemberExpression: "off", SwitchCase: 1 }
            ],
            "@stylistic/max-len": [
                "error",
                { code: prettierOptions.printWidth }
            ],
            "unicorn/prevent-abbreviations": "off",

            /* -----------------------------
             * Stylistic / Readability
             * --------------------------- */
            "arrow-body-style": "off",
            "object-curly-spacing": ["error", "always"],
            "prefer-template": "error",
            quotes: ["error", "double"],
            semi: ["error", "always"],
            "unicorn/filename-case": "off",
            "unicorn/numeric-separators-style": "off",
            "unicorn/prefer-array-flat": "off",
            "unicorn/prefer-at": "off",
            "unicorn/prefer-dom-node-dataset": "off",
            "unicorn/prefer-query-selector": "off",
            "unicorn/prefer-spread": "off",
            "unicorn/prefer-string-replace-all": "off",

            /* -----------------------------
             * Code-safety / Best practices
             * Order: core ESLint → @typescript-eslint → third-party
             * --------------------------- */
            "max-depth": ["error", 4],
            "max-params": ["warn", 5],
            "new-cap": ["error", { properties: false }],
            "no-console": "error",
            "no-negated-condition": "off",
            strict: "error",
            "unicorn/explicit-length-check": "off",
            "unicorn/no-array-callback-reference": "off",
            "unicorn/no-array-method-this-argument": "off",
            "unicorn/no-null": "off",
            "unicorn/no-typeof-undefined": "off",

            /* -----------------------------
             * Import / Module
             * --------------------------- */
            "import/extensions": [
                "error",
                "ignorePackages",
                { js: "never", ts: "never" }
            ],
            "import/first": "error",
            "import/newline-after-import": "error",
            "import/no-absolute-path": "error",
            "import/no-amd": "error",
            "import/no-cycle": ["error", { ignoreExternal: true }],
            "import/no-duplicates": "error",
            "import/no-extraneous-dependencies": "error",
            "import/no-mutable-exports": "error",
            "import/no-named-as-default": "error",
            "import/no-named-as-default-member": "error",
            "import/no-named-default": "error",
            "import/no-self-import": "error",
            "import/no-unassigned-import": [
                "error",
                { allow: ["**/*.scss", "**/*.css"] }
            ],
            "import/no-useless-path-segments": "error",
            "import/order": "error",
            "unicorn/prefer-module": "off",

            /* -----------------------------
             * Control-flow / Layout
             * --------------------------- */
            "multiline-ternary": ["error", "always-multiline"],
            "operator-linebreak": [
                "error",
                "after",
                { overrides: { "?": "before", ":": "before" } }
            ],

            /* -----------------------------
             * TypeScript-specific
             * --------------------------- */
            "@typescript-eslint/no-unused-vars": [
                "error",
                { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }
            ],
            "unicorn/no-unused-properties": "error"
        }
    },

    // Allow config files to use paths with extensions
    // so that they match Node.js ESM resolution
    // and avoid "Unable to resolve path to module" errors.
    {
        files: ["*.config.js"],
        rules: { "import/extensions": "off" }
    },

    // Allow dev dependencies in all kinds of test files
    {
        files: [
            "**/*.test.ts",
            "**/*.spec.ts",
            "**/*.test.js",
            "**/*.spec.js",
            "**/*.steps.js",
            "**/*.steps.ts"
        ],
        rules: {
            "import/no-extraneous-dependencies": "off"
        }
    },

    // Allow Given/When/Then/And/But to be used as functions
    // without'new' in test step definition files
    {
        files: ["**/*.steps.js", "**/*.steps.ts"],
        rules: {
            "new-cap": [
                "error",
                {
                    properties: false,
                    capIsNewExceptions: ["Given", "When", "Then", "And", "But"]
                }
            ]
        }
    }
];
