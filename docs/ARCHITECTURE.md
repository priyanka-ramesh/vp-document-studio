# Architecture

- `src/App.tsx`: responsive shell, home dashboard, routes and tool workflow state.
- `src/lib/pdf.ts`: browser-only PDF manipulation and downloads using pdf-lib and JSZip.
- `src/lib/converters.ts`: JSON/XML, CSV, Excel and SQL conversion functions.
- `src/styles.css`: responsive design tokens, themes, reduced-motion support and VP visual system.

No backend or database is present. Files are passed directly from browser File APIs to processing libraries. Output is generated as a Blob/Uint8Array and downloaded using a temporary object URL.
