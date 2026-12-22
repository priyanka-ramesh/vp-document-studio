# VP — Document Studio

VP is a browser-first PDF and data conversion workspace built with React, Vite and TypeScript. It is also a practical Git/GitHub learning project: features are developed in small, testable changes with branches, commits, pull requests, releases and documentation.

No account, API key, paid service or application backend is required. Files are processed in the browser by the selected libraries.

## Included tools

### PDF
- Merge multiple PDFs (order can be changed)
- Split into ranges, individual pages or equal-sized groups (multiple outputs are ZIPped)
- Remove selected pages (with an explicit confirmation)
- Extract selected pages as one PDF or separate files in a ZIP
- Organize pages: move, rotate and delete
- Convert JPG/PNG images into an A4, Letter or fit-to-image PDF
- Flatten supported AcroForm fields
- Password protect / unlock screens are included, but processing is deliberately blocked: `pdf-lib` does not implement standard PDF encryption/decryption. No fake output is generated.

### Data conversion
- JSON to XML and XML to JSON
- JSON viewer: interactive tree, table and formatted JSON; C# class generation
- Excel to JSON (object or array output)
- CSV to JSON (comma, semicolon or tab delimiter; optional headers)
- JSON to Excel
- Excel to SQL (Oracle, PostgreSQL, MySQL and SQL Server identifier styles)

## Requirements

- Node.js 20.19+ or 22.12+ recommended
- npm
- Current Chrome, Edge, Firefox or Safari

## Run on Windows PowerShell

```powershell
cd D:\Projects\VP\vp-app
npm install
npm run dev
```

Open the Local URL printed by Vite. To create a production build:

```powershell
npm run build
npm run preview
```

## Verification commands

```powershell
npm run check:source
npm test
npm run build
```

If npm reports that the `esbuild` install scripts were blocked, approve the script using `npm install-scripts approve esbuild`, then run `npm rebuild esbuild` before starting Vite.

For the full manual test plan, use [`TEST-CHECKLIST.md`](./TEST-CHECKLIST.md). For the Git learning path, use [`docs/GIT-SKILLS-PLAN.md`](./docs/GIT-SKILLS-PLAN.md).

## Privacy and security

- PDF and data conversion code runs client-side. No app server or database is used.
- The app does not send source files to a remote service.
- Do not use the app on a shared computer if downloaded outputs or browser memory could be accessed by another person.
- PDF password encryption and decryption are not implemented in this build. The UI explains this instead of claiming a file was protected/unlocked.
- Flattening currently targets supported AcroForm fields. It is not a universal annotation/XFA flattening engine.
- The SQL generator emits INSERT statements only. Review the generated SQL and schema before running it against a database.

## Libraries and limitations

- `pdf-lib`: merge, copy/extract, page ordering, rotation, image embedding and supported AcroForm flattening.
- `xlsx`: spreadsheet parsing and workbook generation.
- `fast-xml-parser`: XML parsing and building.
- `jszip`: bundling multiple split outputs.
- `framer-motion` and `lucide-react`: UI motion and icons.

Large PDFs/workbooks can consume browser memory. For very large files, use smaller batches. The app reports parsing and compatibility errors rather than silently skipping failed files.
