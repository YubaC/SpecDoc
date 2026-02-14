/**
 * @file Utility to read and merge ignore patterns from multiple files
 *
 * This file defines a function `readIgnorePatterns` that takes an array of
 * file names, reads their contents, and merges the ignore patterns while
 * filtering out comments and empty lines.
 *
 * The resulting array of patterns can be used in ESLint's `ignores` field
 * or similar configurations.
 *
 * @copyright 2026 Yuba Technology contributors
 * @license GPL-3.0-or-later
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Read and merge ignore patterns from multiple files.
 *
 * - Skips missing files, comment lines and blank lines.
 * - Resolves file names relative to the project root (uses root as base).
 * - Won't throw if a file is missing, but will throw for read errors
 *   (permission errors, I/O errors, etc.).
 *
 * @param {string[]} files - File names relative to project root.
 * @returns {string[]} Merged array of ignore patterns.
 * @throws {Error} If a file cannot be read due to permissions or I/O errors.
 * @example
 * const patterns = readIgnorePatterns([".gitignore", ".eslintignore"]);
 * // => ['node_modules/', 'dist/', 'coverage/']
 */
function readIgnorePatterns(files) {
    const patterns = [];
    for (const file of files) {
        const filePath = path.resolve(__dirname, "../", file);
        if (!fs.existsSync(filePath)) continue;

        const lines = fs
            .readFileSync(filePath, "utf8")
            .split("\n")
            .map((line) => line.trim())
            .filter((line) => line && !line.startsWith("#"));
        patterns.push(...lines);
    }

    return patterns;
}

export default readIgnorePatterns;
