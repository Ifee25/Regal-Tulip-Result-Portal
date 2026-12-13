const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");
const ts = require("typescript");

const moduleValue = { exports: {} };
const source = readFileSync("src/lib/resultFilters.ts", "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
runInNewContext(compiled, { module: moduleValue, exports: moduleValue.exports });
const { resultSession, matchesResultFilters } = moduleValue.exports;

test("formatting variants of an academic session share one menu value and filter", () => {
  const rows = [
    { assessment_data: { session: "2025/2026" } },
    { assessment_data: { session: "2025/2026." } },
    { assessment_data: JSON.stringify({ session: "2025 / 2026\u200b" }) },
    { assessment_data: { session: "２０２５／２０２６" } },
  ];
  assert.deepEqual([...new Set(["2025/2026", ...rows.map(resultSession)])], ["2025/2026"]);
  assert.ok(rows.every((row) => matchesResultFilters(row, {
    className: "All", session: "2025/2026", term: "All",
  })));
});
