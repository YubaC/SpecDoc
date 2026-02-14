/**
 * @file Tests for `../index.ts`
 *
 * @copyright 2026 Yuba Technology contributors
 * @license GPL-3.0-or-later
 */

import { hello } from "../index";

describe("hello", () => {
    it("should greet with name", () => {
        expect(hello("World")).toBe("Hello, World!");
    });
});
