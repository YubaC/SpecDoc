import { createDefaultPreset } from "ts-jest";

import alias from "./config/alias.js";
import readIgnorePatterns from "./config/read-ignore-patterns.js";

const tsJestTransformCfg = createDefaultPreset().transform;

// Files to read ignore patterns from
// lower <-- priority --> higher
const ignoreFiles = [".gitignore"];
const ignorePatterns = readIgnorePatterns(ignoreFiles);

const coveragePathIgnorePatterns = [
    ...ignorePatterns.filter((p) => /^[\w./-]+$/.test(p)),
    String.raw`/__tests__/.*\.test\.ts$`
];

const moduleNameMapper = {
    // Convert tsconfig paths to Jest moduleNameMapper format
    ...(() => {
        const accumulator = {};
        for (const [key, value] of Object.entries(alias)) {
            const jestKey = `^${key.replaceAll("*", "(.*)")}$`;
            const jestValue = value.map((v) => v.replaceAll("*", "$1"));
            accumulator[jestKey] =
                jestValue.length === 1 ? jestValue[0] : jestValue;
        }
        return accumulator;
    })()
};

const testReportConfig = {
    reporters: [
        "default",
        [
            "jest-junit",
            {
                outputDirectory: "reports",
                outputName: "junit.unit.xml"
            }
        ]
    ]
};

const coverageReportConfig = {
    collectCoverage: true,
    coverageDirectory: "reports",
    coverageReporters: ["lcovonly", "text", "text-summary"],
    coveragePathIgnorePatterns,
    coverageThreshold: {
        global: {
            branches: 90,
            functions: 90,
            lines: 90,
            statements: 90
        }
    }
};

/** @type {import("jest").Config} **/
export default {
    testEnvironment: "node",
    transform: tsJestTransformCfg,

    // Aliases from tsconfig paths
    moduleNameMapper,

    // Reporters
    ...testReportConfig,
    ...coverageReportConfig
};
