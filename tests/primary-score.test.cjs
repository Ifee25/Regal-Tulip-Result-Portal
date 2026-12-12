const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");
const ts = require("typescript");

const moduleValue = { exports: {} };
const source = readFileSync("src/lib/primaryScore.ts", "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText;
runInNewContext(compiled, { module: moduleValue, exports: moduleValue.exports });
const { formatPrimaryTotal, getPrimaryAverage, getPrimaryPercentage, getPrimaryTotal } = moduleValue.exports;

function subject(scores) {
  const row = { subject: "NUMERACY", ...scores };
  return { ...row, total: getPrimaryTotal(row) };
}

test("a missed CAT preserves the exam mark and evaluates it out of 60", () => {
  const examOnly = subject({ cat_not_applicable: true, exam: 45 });
  assert.equal(examOnly.total, 45);
  assert.equal(formatPrimaryTotal(examOnly), "45/60");
  assert.equal(getPrimaryPercentage(examOnly), 75);
  assert.equal(getPrimaryAverage([examOnly, subject({ cat: 20, exam: 35 })]), 65);
});

test("a blank exam with a missed CAT is ungraded, but a zero exam counts", () => {
  const blank = subject({ cat_not_applicable: true });
  const zero = subject({ cat_not_applicable: true, exam: 0 });
  assert.equal(formatPrimaryTotal(blank), "");
  assert.equal(formatPrimaryTotal(zero), "0/60");
  assert.equal(getPrimaryAverage([blank, zero]), 0);
});

test("numeric CAT scores and subjects marked not offered keep their meanings", () => {
  const zeroCat = subject({ cat: 0, exam: 45 });
  const notOffered = subject({ not_offered: true });
  assert.equal(formatPrimaryTotal(zeroCat), 45);
  assert.equal(getPrimaryPercentage(zeroCat), 45);
  assert.equal(formatPrimaryTotal(notOffered), "N/A");
  assert.equal(getPrimaryAverage([notOffered]), undefined);
});
