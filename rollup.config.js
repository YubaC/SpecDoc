import fs from "node:fs";

import typescript from "@rollup/plugin-typescript";
import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";

// Read package.json
const pkg = JSON.parse(fs.readFileSync("./package.json", "utf8"));

// Check if it is in development mode
// (determined by the command line parameter -w)
const isDevMode = process.argv.includes("-w");

// Automatically read dependencies from package.json
const external = [
    ...Object.keys(pkg.dependencies || {}),
    ...Object.keys(pkg.peerDependencies || {})
];

// Shared plugins
const plugins = [
    typescript({
        tsconfig: "./tsconfig.json",
        declaration: true,
        // Only generate source map in development mode (rollup -w)
        declarationMap: isDevMode,
        declarationDir: "./dist"
    }),
    resolve({
        browser: true,
        preferBuiltins: true
    }),
    commonjs()
];

// Shared output configuration
const commonOutputConfig = {
    // Only generate source map in development mode (rollup -w)
    sourcemap: isDevMode
};

export default [
    // CommonJs build (Node.js)
    {
        input: "src/index.ts",
        output: {
            file: pkg.main || "dist/index.js",
            format: "cjs",
            ...commonOutputConfig
        },
        plugins,
        external
    },
    // ES Module build (Node.js, modern browsers)
    {
        input: "src/index.ts",
        output: {
            file: pkg.module || "dist/index.esm.js",
            format: "es",
            ...commonOutputConfig
        },
        plugins,
        external
    }
];
