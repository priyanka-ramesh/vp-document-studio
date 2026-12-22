import * as ts from 'typescript';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const files = ['src/App.tsx','src/main.tsx','src/components/JsonViewer.tsx','src/lib/converters.ts','src/lib/pdf.ts','src/lib/ranges.ts','src/lib/json-viewer.ts','src/lib/converters.test.ts','src/lib/json-viewer.test.ts'];
let failed = false;
for (const file of files) {
  const source = readFileSync(resolve(file), 'utf8');
  const result = ts.transpileModule(source, { fileName: file, reportDiagnostics: true, compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX } });
  const errors = (result.diagnostics || []).filter(d => d.category === ts.DiagnosticCategory.Error);
  if (errors.length) { failed = true; console.error(`FAIL ${file}`); for (const error of errors) console.error(ts.flattenDiagnosticMessageText(error.messageText, '\n')); }
  else console.log(`PASS ${file}`);
}
if (failed) process.exit(1);
console.log(`Syntax smoke-check passed for ${files.length} TypeScript files.`);
