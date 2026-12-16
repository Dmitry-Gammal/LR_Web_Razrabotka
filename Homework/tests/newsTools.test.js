import test from "node:test";
import assert from "node:assert/strict";
import {diff, sort} from "../modules/newsTools.js";

test("diff returns every first-array item missing from the second", () => {
    assert.deepEqual(diff(["mclaren", "norris", "piastri"], ["norris"]), ["mclaren", "piastri"]);
});

test("diff preserves repeated items that are absent from the second array", () => {
    assert.deepEqual(diff(["team", "team", "race"], ["race"]), ["team", "team"]);
});

test("sort alphabetizes letters in each word and then sorts the words", () => {
    assert.equal(sort("Норрис McLaren"), "Иноррс Acelmnr");
});

test("sort returns an empty string when the input contains no letters or numbers", () => {
    assert.equal(sort("!? ..."), "");
});
