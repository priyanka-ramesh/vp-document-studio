import { describe, expect, it } from 'vitest';
import { csvToJson, inferCSharp, jsonToWorkbook, jsonToXml, rowsToSql, xmlToJson } from './converters';
import { parsePageRanges } from './ranges';

describe('data converters and page ranges', () => {
  it('expands and de-duplicates page ranges into zero-based indices', () => {
    expect(parsePageRanges('1-3, 3, 5', 6)).toEqual([0, 1, 2, 4]);
  });
  it('rejects page ranges outside the document', () => {
    expect(() => parsePageRanges('2-8', 5)).toThrow();
  });
  it('parses quoted CSV cells and headers', () => {
    expect(csvToJson('name,city\n"A, B",Chennai')).toEqual([{ name: 'A, B', city: 'Chennai' }]);
  });
  it('round-trips a simple JSON object through XML', () => {
    const xml = jsonToXml({ name: 'VP', count: 2 });
    expect(xmlToJson(xml)).toEqual({ root: { name: 'VP', count: 2 } });
  });
  it('creates a non-empty Excel workbook from JSON records', () => {
    const workbook = jsonToWorkbook([{ name: 'VP', count: 2 }]);
    expect(workbook.byteLength).toBeGreaterThan(0);
  });
  it('generates escaped SQL strings', () => {
    expect(rowsToSql([{ name: "O'Neil", age: 3 }], 'PEOPLE', 'oracle')).toContain("'O''Neil'");
  });
  it('creates nested C# model declarations', () => {
    const code = inferCSharp({ name: 'A', address: { city: 'Chennai' } });
    expect(code).toContain('public class Root');
    expect(code).toContain('public class Address');
  });
});
