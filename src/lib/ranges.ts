export function parsePageRanges(input: string, pageCount: number): number[] {
  const result = new Set<number>();
  for (const part of input.split(',').map(s => s.trim()).filter(Boolean)) {
    const match = part.match(/^(\d+)\s*(?:-\s*(\d+))?$/);
    if (!match) throw new Error(`Invalid page range: ${part}`);
    const start = Number(match[1]); const end = Number(match[2] || match[1]);
    if (start < 1 || end < start || end > pageCount) throw new Error(`Page range ${part} is outside 1–${pageCount}.`);
    for (let page = start; page <= end; page++) result.add(page - 1);
  }
  return [...result].sort((a, b) => a - b);
}
