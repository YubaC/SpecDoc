import assert from "node:assert";
import { Given, When, Then } from "@cucumber/cucumber";
import { hello } from "../../src/index";

let name: string;
let result: string;

Given("the name is {string}", function (inputName) {
    name = inputName;
});

When("I call the hello function", function () {
    result = hello(name);
});

Then("the result should be {string}", function (expected) {
    assert.strictEqual(result, expected);
});
