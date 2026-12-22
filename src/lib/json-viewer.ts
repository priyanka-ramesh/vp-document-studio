export type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function flattenValue(value: unknown, prefix: string, output: JsonRecord): void {
  if (isRecord(value)) {
    const entries = Object.entries(value);
    if (!entries.length) output[prefix || 'value'] = '{}';
    else for (const [key, child] of entries) flattenValue(child, prefix ? `${prefix}.${key}` : key, output);
    return;
  }
  if (Array.isArray(value)) {
    output[prefix || 'value'] = JSON.stringify(value);
    return;
  }
  output[prefix || 'value'] = value;
}

export function flattenJsonRows(value: unknown): JsonRecord[] {
  const sourceRows = Array.isArray(value) ? value : [value];
  return sourceRows.map((item) => {
    const row: JsonRecord = {};
    if (isRecord(item)) flattenValue(item, '', row);
    else row.value = item;
    return row;
  });
}

function csvCell(value: unknown): string {
  const text = value === null || value === undefined ? '' : String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function jsonRowsToCsv(rows: JsonRecord[]): string {
  if (!rows.length) return '';
  const columns = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  return [columns.map(csvCell).join(','), ...rows.map((row) => columns.map((key) => csvCell(row[key])).join(','))].join('\r\n');
}

export function getJsonParseError(error: unknown): string {
  const message = error instanceof Error ? error.message : 'Invalid JSON';
  const position = message.match(/position\s+(\d+)/i);
  if (!position) return message;
  const index = Number(position[1]);
  return `${message} (near character ${index + 1})`;
}

export type JsonTableSource = { path: string; rows: unknown[] };

export function getJsonTableSources(value: unknown): JsonTableSource[] {
  const sources: JsonTableSource[] = [];
  const visit = (current: unknown, path: string): void => {
    if (Array.isArray(current)) {
      if (current.length) sources.push({ path: path || '$', rows: current });
      current.forEach((item, index) => visit(item, `${path}[${index}]`));
      return;
    }
    if (isRecord(current)) {
      for (const [key, child] of Object.entries(current)) visit(child, path ? `${path}.${key}` : key);
    }
  };
  if (Array.isArray(value)) sources.push({ path: '$', rows: value });
  else visit(value, '$');
  if (!sources.length) sources.push({ path: '$', rows: [value] });
  return sources;
}
