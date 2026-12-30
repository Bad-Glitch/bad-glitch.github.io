import test from "node:test";
import assert from "node:assert/strict";
import { parseCsvRows } from "../public/home-labs/admin/csv-parser.mjs";

test("parses LF and CRLF records while preserving trailing empty columns", () => {
  const header = "Exam,ExamID,ActivationCode,,,,,";
  const record = "CEH v13,exam_300ed68edddcb14b,ABCD-EF01-2345-6789-ABCD-EF01-2345-6789,,,,,used";
  const expected = [
    ["Exam", "ExamID", "ActivationCode", "", "", "", "", ""],
    ["CEH v13", "exam_300ed68edddcb14b", "ABCD-EF01-2345-6789-ABCD-EF01-2345-6789", "", "", "", "", "used"],
  ];

  assert.deepEqual(parseCsvRows(header + "\n" + record + "\n"), expected);
  assert.deepEqual(parseCsvRows(header + "\r\n" + record + "\r\n"), expected);
});

test("strips a UTF-8 BOM and handles commas and escaped quotes in quoted fields", () => {
  const csv = '\uFEFFExam,Description\r\n"Network+, Advanced","He said ""ready"""';

  assert.deepEqual(parseCsvRows(csv), [
    ["Exam", "Description"],
    ["Network+, Advanced", 'He said "ready"'],
  ]);
});

test("preserves newlines inside quoted fields", () => {
  const csv = 'Name,Notes\nExample,"Line one\nLine two"\n';

  assert.deepEqual(parseCsvRows(csv), [
    ["Name", "Notes"],
    ["Example", "Line one\nLine two"],
  ]);
});

test("skips blank lines and rejects an unclosed quoted field", () => {
  assert.deepEqual(parseCsvRows("A,B\r\n\r\n1,2\r\n"), [
    ["A", "B"],
    ["1", "2"],
  ]);
  assert.throws(() => parseCsvRows('A,B\n"unfinished,field'), /unclosed quoted field/i);
});

test("rejects non-string input", () => {
  assert.throws(() => parseCsvRows(null), /must be a string/i);
});
