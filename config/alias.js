/**
 * @file Alias provider for development tools (ESLint, Rollup, etc.)
 *
 * This file reads `compilerOptions.paths` from `tsconfig.json`
 * (comments allowed), and returns an alias object for
 * Rollup/ESLint/other tooling. If `tsconfig.json` is missing, it safely
 * returns an empty object. Useful for mapping import paths like `@/`.
 *
 * @example
 * import alias from './alias.js';
 * // => { '@/*': [ 'src/*' ] } (Maps `@/` to `src/` in import paths)
 *
 * @copyright 2026 Yuba Technology contributors
 * @license GPL-3.0-or-later
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import stripJsonComments from "strip-json-comments";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tsconfigPath = path.resolve(__dirname, "../tsconfig.json");
const tsconfigRaw = fs.readFileSync(tsconfigPath, "utf8");
const tsconfig = JSON.parse(stripJsonComments(tsconfigRaw));

export default tsconfig.compilerOptions.paths || {};
