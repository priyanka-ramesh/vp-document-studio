import { describe, expect, it } from 'vitest';
import { flattenJsonRows, getJsonParseError, getJsonTableSources, jsonRowsToCsv } from './json-viewer';

describe('JSON viewer data helpers', () => {
  it('flattens nested objects into dotted column names', () => {
    expect(flattenJsonRows([{ id: 1, address: { city: 'Chennai' } }])).toEqual([{ id: 1, 'address.city': 'Chennai' }]);
  });
  it('keeps arrays as JSON values while flattening records', () => {
    expect(flattenJsonRows({ tags: ['a', 'b'] })).toEqual([{ tags: '["a","b"]' }]);
  });
  it('creates CSV with escaped quotes and stable union of columns', () => {
    expect(jsonRowsToCsv([{ name: 'A, "B"', age: 2 }, { name: 'C', city: 'Chennai' }])).toBe('name,age,city\r\n"A, ""B""",2,\r\nC,,Chennai');
  });
  it('finds nested arrays for table selection', () => {
    expect(getJsonTableSources({ data: { items: [{ id: 1 }] } })).toEqual([{ path: '$.data.items', rows: [{ id: 1 }] }]);
  });
  it('returns a useful JSON parse error', () => {
    expect(getJsonParseError(new SyntaxError('Unexpected token at position 4'))).toContain('character 5');
  });
});
