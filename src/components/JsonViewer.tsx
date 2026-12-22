import { useMemo, useState } from 'react';
import { Braces, Check, ChevronDown, ChevronRight, Clipboard, Download, Search, Table2 } from 'lucide-react';
import { flattenJsonRows, getJsonParseError, getJsonTableSources, jsonRowsToCsv } from '../lib/json-viewer';

type Mode = 'tree' | 'table' | 'code';
type Props = { source: string; onModeChange?: (mode: Mode) => void };

const SAMPLE = `{
  "customer": {
    "id": 1024,
    "name": "Priya",
    "active": true,
    "address": { "city": "Chennai", "country": "India" }
  },
  "orders": [
    { "orderId": "ORD-1001", "amount": 2450, "status": "Shipped" },
    { "orderId": "ORD-1002", "amount": 1800, "status": "Processing" }
  ]
}`;

function TreeNode({ name, value, path, depth = 0, search }: { name: string; value: unknown; path: string; depth?: number; search: string }) {
  const [open, setOpen] = useState(depth < 1);
  const [copied, setCopied] = useState(false);
  const complex = value !== null && typeof value === 'object';
  const entries = complex ? Object.entries(value as Record<string, unknown>) : [];
  const display = value === null ? 'null' : typeof value === 'string' ? `"${value}"` : String(value);
  const typeClass = value === null ? 'json-null' : typeof value === 'string' ? 'json-string' : typeof value === 'number' ? 'json-number' : typeof value === 'boolean' ? 'json-boolean' : 'json-muted';
  const matches = !search || name.toLowerCase().includes(search.toLowerCase()) || path.toLowerCase().includes(search.toLowerCase()) || (!complex && display.toLowerCase().includes(search.toLowerCase()));
  if (!matches && complex && !entries.some(([key, child]) => JSON.stringify(child).toLowerCase().includes(search.toLowerCase()) || key.toLowerCase().includes(search.toLowerCase()))) return null;
  const copyPath = async () => { try { await navigator.clipboard.writeText(path); setCopied(true); window.setTimeout(() => setCopied(false), 1200); } catch { /* Clipboard may be unavailable in non-secure contexts. */ } };
  return <div className="json-tree-node">
    <div className="json-tree-line" style={{ paddingLeft: depth * 18 }}>
      {complex ? <button className="json-tree-toggle" onClick={() => setOpen(!open)} aria-label={`${open ? 'Collapse' : 'Expand'} ${name}`}>{open ? <ChevronDown size={14}/> : <ChevronRight size={14}/>}</button> : <span className="json-tree-spacer"/>}
      <span className="json-tree-key">{name}</span><span className="json-tree-colon">:</span>
      {complex ? <button className="json-tree-summary" onClick={() => setOpen(!open)}>{Array.isArray(value) ? `Array(${value.length})` : `Object(${entries.length})`}</button> : <span className={typeClass}>{display}</span>}
      <button className="json-tree-copy" title="Copy JSON path" onClick={copyPath}>{copied ? <Check size={12}/> : <Clipboard size={12}/>}</button>
    </div>
    {complex && open && <div>{entries.map(([key, child], index) => <TreeNode key={`${path}.${key}.${index}`} name={Array.isArray(value) ? `[${key}]` : key} value={child} path={`${path}${Array.isArray(value) ? `[${key}]` : `.${key}`}`} depth={depth + 1} search={search}/>)}</div>}
  </div>;
}

export default function JsonViewer({ source, onModeChange }: Props) {
  const [mode, setMode] = useState<Mode>('tree');
  const [search, setSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [tablePath, setTablePath] = useState('');
  const [sort, setSort] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  const [page, setPage] = useState(0);
  const [copied, setCopied] = useState(false);
  const parsed = useMemo(() => {
    try { return { value: JSON.parse(source.trim() || SAMPLE) as unknown, error: '' }; }
    catch (error) { return { value: null, error: getJsonParseError(error) }; }
  }, [source]);
  const tableSources = useMemo(() => parsed.error ? [] : getJsonTableSources(parsed.value), [parsed]);
  const activeTableSource = tableSources.find((item) => item.path === tablePath) ?? tableSources[0];
  const rows = useMemo(() => activeTableSource ? flattenJsonRows(activeTableSource.rows) : [], [activeTableSource]);
  const columns = useMemo(() => [...new Set(rows.flatMap((row) => Object.keys(row)))], [rows]);
  const filteredRows = useMemo(() => {
    let result = rows.filter((row) => !tableSearch || Object.values(row).some((value) => String(value ?? '').toLowerCase().includes(tableSearch.toLowerCase())));
    if (sort) result = [...result].sort((a, b) => String(a[sort.key] ?? '').localeCompare(String(b[sort.key] ?? ''), undefined, { numeric: true }) * (sort.direction === 'asc' ? 1 : -1));
    return result;
  }, [rows, tableSearch, sort]);
  const pageSize = 20;
  const pageCount = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const visibleRows = filteredRows.slice(page * pageSize, (page + 1) * pageSize);
  const formatted = parsed.error ? '' : JSON.stringify(parsed.value, null, 2);
  const chooseMode = (next: Mode) => { setMode(next); onModeChange?.(next); };
  const copy = async (value: string) => { try { await navigator.clipboard.writeText(value); setCopied(true); window.setTimeout(() => setCopied(false), 1300); } catch { /* Clipboard may be unavailable. */ } };
  const downloadCsv = () => { const blob = new Blob([jsonRowsToCsv(filteredRows)], { type: 'text/csv;charset=utf-8' }); const url = URL.createObjectURL(blob); const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'json-table.csv'; anchor.click(); URL.revokeObjectURL(url); };
  return <section className="json-viewer-panel">
    <div className="json-viewer-head"><div><span className="json-viewer-kicker">LIVE JSON INSPECTOR</span><h3>Explore your data</h3><p>Switch between nested structure, rows and formatted source.</p></div><span className="json-valid-pill"><span/> {parsed.error ? 'Invalid JSON' : 'Valid JSON'}</span></div>
    <div className="json-view-tabs" role="tablist" aria-label="JSON display mode">
      <button className={mode === 'tree' ? 'active' : ''} onClick={() => chooseMode('tree')}><Braces size={15}/> Tree</button>
      <button className={mode === 'table' ? 'active' : ''} onClick={() => chooseMode('table')}><Table2 size={15}/> Table</button>
      <button className={mode === 'code' ? 'active' : ''} onClick={() => chooseMode('code')}><span className="json-code-icon">{`{ }`}</span> Formatted JSON</button>
    </div>
    {parsed.error ? <div className="json-parse-error"><b>Could not parse JSON</b><span>{parsed.error}</span><small>Check commas, quotes, brackets and trailing characters in the source editor above.</small></div> : <>
      {mode === 'tree' && <div className="json-tree-view"><div className="json-view-toolbar"><label className="json-search"><Search size={14}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search keys, paths or values..."/></label><button className="json-small-action" onClick={() => copy(formatted)}>{copied ? <Check size={13}/> : <Clipboard size={13}/>} {copied ? 'Copied' : 'Copy JSON'}</button></div><div className="json-tree-scroll">{!source.trim() && <div className="json-demo-note">Sample preview · paste your JSON above to inspect your own data.</div>}<TreeNode name="root" value={parsed.value} path="$" search={search}/></div></div>}
      {mode === 'table' && <div className="json-table-view"><div className="json-view-toolbar"><label className="json-search"><Search size={14}/><input value={tableSearch} onChange={(event) => { setTableSearch(event.target.value); setPage(0); }} placeholder="Search table values..."/></label><button className="json-small-action" onClick={downloadCsv} disabled={!filteredRows.length}><Download size={13}/> Export CSV</button></div><div className="json-table-meta-row"><div className="json-table-meta">{filteredRows.length} {filteredRows.length === 1 ? 'record' : 'records'} · {columns.length} columns · nested objects flattened to dotted paths</div>{tableSources.length > 1 && <label className="json-array-select">Array <select value={activeTableSource?.path ?? ''} onChange={(event) => { setTablePath(event.target.value); setPage(0); }} aria-label="Choose JSON array">{tableSources.map((item) => <option key={item.path} value={item.path}>{item.path}</option>)}</select></label>}</div><div className="data-table-wrap json-table-scroll"><table className="data-table"><thead><tr>{columns.map((column) => <th key={column}><button onClick={() => setSort((current) => current?.key === column ? { key: column, direction: current.direction === 'asc' ? 'desc' : 'asc' } : { key: column, direction: 'asc' })}>{column}{sort?.key === column ? (sort.direction === 'asc' ? ' ↑' : ' ↓') : ' ↕'}</button></th>)}</tr></thead><tbody>{visibleRows.map((row, index) => <tr key={`${page}-${index}`}>{columns.map((column) => <td key={column}>{row[column] === null ? <span className="json-null">null</span> : typeof row[column] === 'object' ? JSON.stringify(row[column]) : String(row[column] ?? '—')}</td>)}</tr>)}</tbody></table>{!visibleRows.length && <div className="json-empty-table">No matching records.</div>}</div><div className="json-pagination"><span>Page {page + 1} of {pageCount}</span><div><button disabled={page === 0} onClick={() => setPage((current) => Math.max(0, current - 1))}>Previous</button><button disabled={page + 1 >= pageCount} onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))}>Next</button></div></div></div>}
      {mode === 'code' && <div className="json-code-view"><div className="json-code-toolbar"><span>JSON · {formatted.length.toLocaleString()} characters</span><button className="json-small-action" onClick={() => copy(formatted)}>{copied ? <Check size={13}/> : <Clipboard size={13}/>} {copied ? 'Copied' : 'Copy'}</button></div><pre><code>{formatted}</code></pre></div>}
    </>}
  </section>;
}
