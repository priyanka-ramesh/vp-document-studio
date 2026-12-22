import { XMLBuilder, XMLParser, XMLValidator } from 'fast-xml-parser';
import * as XLSX from 'xlsx';

export type SqlDialect = 'oracle' | 'postgres' | 'mysql' | 'sqlserver';
export function parseCsv(text: string, delimiter = ','): string[][] {
  const rows: string[][] = []; let row: string[] = []; let cell = ''; let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') { if (quoted && text[i + 1] === '"') { cell += '"'; i++; } else quoted = !quoted; }
    else if (ch === delimiter && !quoted) { row.push(cell); cell = ''; }
    else if ((ch === '\n' || ch === '\r') && !quoted) { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); if (row.some(v => v !== '')) rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  row.push(cell); if (row.some(v => v !== '')) rows.push(row); return rows;
}
export function csvToJson(text: string, delimiter = ',', headers = true): unknown[] {
  const rows = parseCsv(text, delimiter); if (!rows.length) return [];
  if (!headers) return rows;
  const keys = rows[0].map((h, i) => h.trim() || `column_${i + 1}`);
  return rows.slice(1).map(r => Object.fromEntries(keys.map((k, i) => [k, r[i] ?? ''])));
}
export function jsonToXml(value: unknown, root = 'root'): string {
  return new XMLBuilder({ format: true, ignoreAttributes: false, suppressEmptyNode: true }).build({ [root]: value });
}
export function xmlToJson(xml: string): unknown {
  const valid = XMLValidator.validate(xml); if (valid !== true) throw new Error(typeof valid === 'object' ? valid.err.msg : 'Invalid XML');
  return new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_', parseTagValue: true, trimValues: true }).parse(xml);
}
export function workbookToRows(buffer: ArrayBuffer, sheetName?: string): Record<string, unknown>[] {
  const wb = XLSX.read(buffer, { type: 'array', cellDates: true });
  const name = sheetName && wb.SheetNames.includes(sheetName) ? sheetName : wb.SheetNames[0];
  if (!name) throw new Error('The workbook contains no worksheets.');
  return XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets[name], { defval: '' });
}
export function jsonToWorkbook(input: unknown, sheetName = 'Sheet1'): Uint8Array {
  const rows = Array.isArray(input) ? input : [input];
  if (!rows.length) throw new Error('There are no JSON records to export.');
  const ws = XLSX.utils.json_to_sheet(rows.map(x => typeof x === 'object' && x !== null ? x : { value: x }));
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, sheetName.slice(0, 31) || 'Sheet1');
  return XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
}
function sqlIdentifier(value: string, dialect: SqlDialect): string {
  const clean = value.replace(/[^\w$#]/g, '_');
  if (dialect === 'mysql') return `\`${clean}\``;
  if (dialect === 'sqlserver') return `[${clean}]`;
  return `"${clean.toUpperCase()}"`;
}
function sqlValue(value: unknown): string {
  if (value === null || value === undefined || value === '') return 'NULL';
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  if (typeof value === 'boolean') return value ? '1' : '0';
  if (value instanceof Date) return `'${value.toISOString().replace(/'/g, "''")}'`;
  return `'${String(value).replace(/'/g, "''")}'`;
}
export function rowsToSql(rows: Record<string, unknown>[], table: string, dialect: SqlDialect): string {
  if (!rows.length) throw new Error('The selected worksheet has no data rows.');
  const columns = [...new Set(rows.flatMap(r => Object.keys(r)))]; if (!columns.length) throw new Error('No columns were found.');
  const tableName = sqlIdentifier(table || 'IMPORT_DATA', dialect); const cols = columns.map(c => sqlIdentifier(c, dialect));
  const inserts = rows.map(row => `INSERT INTO ${tableName} (${cols.join(', ')}) VALUES (${columns.map(c => sqlValue(row[c])).join(', ')});`);
  return inserts.join('\n');
}
export function inferCSharp(value: unknown, className = 'Root'): string {
  const pascal = (s: string) => s.replace(/[^a-zA-Z0-9]+(.)?/g, (_, c) => c ? c.toUpperCase() : '').replace(/^./, c => c.toUpperCase()) || 'Property';
  const classes = new Map<string, string>();
  const typeOf = (v: unknown, name: string): string => {
    if (v === null) return 'object?';
    if (Array.isArray(v)) return v.length ? `${typeOf(v[0], name)}[]` : 'object[]';
    if (typeof v === 'string') return 'string'; if (typeof v === 'boolean') return 'bool'; if (typeof v === 'number') return Number.isInteger(v) ? 'long' : 'double';
    if (typeof v === 'object') { const n = pascal(name); if (!classes.has(n)) { const props = Object.entries(v as Record<string, unknown>).map(([k, val]) => `    public ${typeOf(val, k)} ${pascal(k)} { get; set; }`).join('\n'); classes.set(n, `public class ${n}\n{\n${props}\n}`); } return n; }
    return 'object?';
  };
  typeOf(value, className); return [...classes.values()].reverse().join('\n\n');
}
