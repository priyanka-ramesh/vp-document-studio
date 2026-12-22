# VP — Complete Manual Test Checklist

Use this checklist after `npm install`, and repeat it for every meaningful release. Record browser, OS, version, date and test result in the release/PR notes. Check an item only after verifying the actual result.

## 0. Environment and startup

- [ ] `node --version` reports a supported Node.js version.
- [ ] `npm --version` works.
- [ ] `npm install` completes without an unresolved install-script warning.
- [ ] `npm run check:source` passes.
- [ ] `npm test` passes.
- [ ] `npm run build` completes and creates `dist/`.
- [ ] `npm run dev` starts without terminal errors.
- [ ] Homepage loads at the Vite URL without a blank page.
- [ ] Browser console has no uncaught errors or missing-module errors.
- [ ] Refreshing the homepage still renders correctly.
- [ ] Directly opening a tool URL (for example `/json-viewer`) works.
- [ ] Unknown route returns the app's home experience rather than a blank page.
- [ ] `npm run preview` serves the production build.

## 1. Branding, layout and navigation

- [ ] Header brand reads **VP**.
- [ ] Footer brand and copyright read **VP**.
- [ ] Browser tab title and description use VP branding.
- [ ] No unintended Veyra/Paperflow branding remains in user-visible UI.
- [ ] Home, All tools, Organize PDF, Protect PDF and Data tools navigation work.
- [ ] Every tool card opens the correct tool page.
- [ ] Back/forward browser navigation works.
- [ ] Search filters tools by name and description.
- [ ] Empty search results are understandable.
- [ ] Mobile menu opens, navigates and closes.
- [ ] Light theme works.
- [ ] Dark theme works.
- [ ] System theme follows the operating-system preference.
- [ ] Theme choice persists after refresh.
- [ ] Existing v1.0.2 `veyra-theme` preference migrates to `vp-theme`.
- [ ] Layout has no horizontal overflow at narrow mobile widths.
- [ ] Buttons, inputs and links have visible focus states and usable labels.
- [ ] Reduced-motion preference is respected.

## 2. Shared file handling

- [ ] Valid supported file can be selected using the file picker.
- [ ] Drag/drop works where offered.
- [ ] Unsupported extension is rejected with a useful message.
- [ ] Empty file and malformed file show useful errors.
- [ ] Large file failure is handled without crashing the page.
- [ ] Processing state disables duplicate submission.
- [ ] Success state appears only after a real output is created.
- [ ] Downloaded file has a meaningful filename and correct extension.
- [ ] Downloaded output opens in an appropriate desktop application.
- [ ] Selecting another file resets stale options/results.
- [ ] No source file is uploaded to an application backend.

## 3. PDF test fixtures to prepare

Prepare local fixtures (do not commit confidential files):

- [ ] `pdf-3-pages.pdf`: three pages with visibly different text.
- [ ] `pdf-2-pages.pdf`: two pages with different content.
- [ ] `pdf-one-page.pdf`: one page.
- [ ] `pdf-form-acroform.pdf`: a PDF with ordinary AcroForm fields.
- [ ] `pdf-form-xfa.pdf`: optional XFA fixture to verify limitation messaging.
- [ ] `pdf-damaged.pdf`: deliberately invalid/truncated PDF.
- [ ] `image-one.png` and `image-two.jpg`: different dimensions/orientations.
- [ ] `image-transparent.png`: transparency fixture.
- [ ] `pdf-large.pdf`: a larger non-sensitive performance fixture.

## 4. Merge PDF

- [ ] Select two PDFs.
- [ ] Select three or more PDFs.
- [ ] Change input order before merging.
- [ ] Verify output page count equals the sum of input page counts.
- [ ] Verify output page order matches selected order.
- [ ] Merge files with different page sizes.
- [ ] Cancel/remove one selected file before processing.
- [ ] Attempt one invalid PDF and verify a clear error.
- [ ] Attempt merge with fewer than two files and verify validation.

## 5. Split PDF

- [ ] Split using a single page range.
- [ ] Split using multiple ranges.
- [ ] Split every page into separate files.
- [ ] Split into equal-sized groups.
- [ ] Test first and last page boundaries.
- [ ] Test overlapping ranges.
- [ ] Test reversed range (for example `3-1`).
- [ ] Test zero, negative, non-numeric and out-of-range page numbers.
- [ ] Verify output page counts and page content.
- [ ] Verify multiple outputs are packaged in a ZIP.
- [ ] Verify output filenames are understandable.

## 6. Remove Pages

- [ ] Remove one page.
- [ ] Remove multiple pages.
- [ ] Remove first page.
- [ ] Remove last page.
- [ ] Remove all-but-one page.
- [ ] Attempt to remove every page and verify prevention/error.
- [ ] Review/confirm step is required before processing.
- [ ] Cancel review and verify no output is created.
- [ ] Verify remaining pages retain original order and content.

## 7. Extract Pages

- [ ] Extract one page.
- [ ] Extract a range.
- [ ] Extract multiple disjoint ranges.
- [ ] Extract individual pages as separate outputs.
- [ ] Extract selected pages into one combined PDF.
- [ ] Verify page count and order.
- [ ] Verify separate outputs are ZIPped.
- [ ] Test invalid/out-of-range selections.

## 8. Organize PDF

- [ ] Move a page up.
- [ ] Move a page down.
- [ ] Move first page down and last page up.
- [ ] Rotate one page clockwise.
- [ ] Rotate multiple pages.
- [ ] Delete a page.
- [ ] Restore a deleted page if the UI offers restore.
- [ ] Combine reorder, rotate and delete in one session.
- [ ] Verify downloaded page order, orientation and count.
- [ ] Verify original file remains unchanged.

## 9. Scan to PDF (images to PDF)

- [ ] Add one JPG.
- [ ] Add multiple JPG/PNG images.
- [ ] Reorder images if supported by UI.
- [ ] Remove an image before conversion.
- [ ] Test portrait and landscape images.
- [ ] Test A4, Letter and fit-to-image page settings.
- [ ] Test orientation and margins.
- [ ] Test a transparent PNG.
- [ ] Verify every image appears on the expected output page.
- [ ] Verify output opens as a valid PDF.

## 10. Protect / Unlock PDF (known limitation)

- [ ] Protect PDF clearly explains that standard PDF encryption is not implemented.
- [ ] Attempting Protect does not create a falsely protected file.
- [ ] Unlock PDF clearly explains that standard decryption is not implemented.
- [ ] Attempting Unlock does not claim to bypass a password.
- [ ] Passwords are not written to console logs or local storage.
- [ ] UI does not claim success for either unsupported operation.

## 11. Flatten PDF

- [ ] Flatten a PDF with supported AcroForm fields.
- [ ] Verify visible field values remain visible.
- [ ] Verify fields are no longer interactive where flattening is supported.
- [ ] Try a PDF without form fields and verify safe behavior.
- [ ] Try XFA/unsupported form and verify limitation/error messaging.
- [ ] Verify original file remains unchanged.

## 12. JSON Viewer — input and validation

Use fixtures with object, array, nested objects, null, strings, numbers, booleans and Unicode.

- [ ] Paste a JSON object.
- [ ] Paste a top-level JSON array.
- [ ] Upload a `.json` file.
- [ ] Test empty editor/sample behavior.
- [ ] Test malformed JSON (missing comma).
- [ ] Test malformed JSON (single quotes).
- [ ] Test trailing comma.
- [ ] Test unmatched braces/brackets.
- [ ] Test `null`, `true`, `false`, zero and decimal values.
- [ ] Test escaped quotes, newlines and Unicode characters.
- [ ] Error message is visible and does not crash the viewer.
- [ ] Validity indicator changes correctly between valid and invalid JSON.

## 13. JSON Viewer — Tree mode

- [ ] Tree is the initial mode.
- [ ] Expand and collapse root object.
- [ ] Expand and collapse nested objects.
- [ ] Expand and collapse arrays.
- [ ] Empty object and empty array display correctly.
- [ ] Primitive values show correct type/value styling.
- [ ] Null is distinguishable from string `"null"`.
- [ ] Search by key.
- [ ] Search by nested path.
- [ ] Search by string/number/boolean value.
- [ ] Search with no match shows an understandable empty state.
- [ ] Copy JSON path for root property.
- [ ] Copy JSON path for nested property.
- [ ] Array paths use numeric indexes.
- [ ] Copy JSON copies valid formatted JSON.
- [ ] Large/deep JSON remains usable or fails gracefully.

## 14. JSON Viewer — Table mode

- [ ] Switch from Tree to Table without losing source JSON.
- [ ] Top-level array of objects becomes rows.
- [ ] Nested object fields become dotted columns (for example `address.city`).
- [ ] Arrays inside records remain readable JSON values.
- [ ] Missing fields show an empty/missing value consistently.
- [ ] Mixed record fields produce a stable union of columns.
- [ ] Nested array path selector appears when multiple table sources exist.
- [ ] Select a nested array and verify correct records.
- [ ] Search table values.
- [ ] Search with no match shows empty state.
- [ ] Sort a column ascending.
- [ ] Sort the same column descending.
- [ ] Change sort column.
- [ ] Pagination appears for more than 20 rows.
- [ ] Previous/Next controls enforce boundaries.
- [ ] Search resets pagination appropriately.
- [ ] Export CSV downloads all filtered rows (not only visible page).
- [ ] CSV escapes commas, quotes and newlines correctly.
- [ ] Open exported CSV in Excel and verify columns/values.
- [ ] Test a primitive top-level JSON value and verify safe behavior.

## 15. JSON Viewer — Formatted JSON / C#

- [ ] Switch to Formatted JSON mode.
- [ ] Indentation is consistent and valid JSON is preserved.
- [ ] Copy formatted JSON and parse it again.
- [ ] Switch between all modes repeatedly.
- [ ] Generate C# classes from a flat object.
- [ ] Generate C# classes from nested objects.
- [ ] Generate C# classes from arrays.
- [ ] Test property names requiring identifier escaping/sanitization.
- [ ] Test null and mixed values.
- [ ] Verify class output is syntactically plausible and names are not duplicated.

## 16. JSON ↔ XML

- [ ] Convert a JSON object to XML.
- [ ] Convert a JSON array to XML.
- [ ] Convert nested objects and arrays.
- [ ] Configure/use root element if exposed.
- [ ] Convert XML back to JSON.
- [ ] Test XML attributes and text nodes.
- [ ] Test empty elements.
- [ ] Test invalid JSON input.
- [ ] Test malformed XML input.
- [ ] Verify Unicode and escaped special characters.
- [ ] Verify output can be copied/downloaded as offered.

## 17. Excel to JSON

Prepare `.xlsx` and `.xls` workbooks with multiple sheets, headers, blank cells and mixed types.

- [ ] Upload `.xlsx` workbook.
- [ ] Upload `.xls` workbook if supported by dependency/browser.
- [ ] Select first worksheet.
- [ ] Select a named worksheet.
- [ ] Convert rows to JSON objects using headers.
- [ ] Convert rows to JSON arrays if offered.
- [ ] Handle blank cells.
- [ ] Handle duplicate/empty headers.
- [ ] Handle dates and numeric values.
- [ ] Handle empty worksheet.
- [ ] Handle invalid workbook.
- [ ] Verify output JSON parses successfully.

## 18. CSV to JSON

- [ ] Convert comma-delimited CSV.
- [ ] Convert semicolon-delimited CSV.
- [ ] Convert tab-delimited CSV.
- [ ] Convert quoted fields containing commas.
- [ ] Convert escaped double quotes.
- [ ] Convert fields containing line breaks.
- [ ] Convert with header row.
- [ ] Convert without header row if offered.
- [ ] Handle blank rows.
- [ ] Handle inconsistent column counts.
- [ ] Handle empty CSV.
- [ ] Verify JSON output parses successfully.

## 19. JSON to Excel

- [ ] Convert array of flat objects.
- [ ] Convert nested objects.
- [ ] Convert empty array.
- [ ] Convert single object if supported.
- [ ] Handle mixed object keys.
- [ ] Download `.xlsx` output.
- [ ] Open output in Excel/LibreOffice.
- [ ] Verify headers and row values.
- [ ] Verify arrays/nested values are represented consistently.

## 20. Excel to SQL

- [ ] Upload workbook and choose worksheet.
- [ ] Enter a valid table name.
- [ ] Generate Oracle INSERT statements.
- [ ] Generate PostgreSQL INSERT statements.
- [ ] Generate MySQL INSERT statements.
- [ ] Generate SQL Server INSERT statements.
- [ ] Test spaces/reserved words in column names.
- [ ] Test apostrophes in string values.
- [ ] Test null, numeric and boolean values.
- [ ] Test date values.
- [ ] Test empty worksheet and invalid table name.
- [ ] Verify SQL is INSERT-only as documented.
- [ ] Review generated SQL manually; never execute against production as a test.

## 21. Privacy, security and resilience

- [ ] Use browser developer Network tab while processing local files; verify source files are not posted to an app server.
- [ ] Verify no secrets/passwords appear in console output.
- [ ] Verify no credentials are stored in local storage.
- [ ] Test malicious-looking filenames and unusual Unicode filenames.
- [ ] Test malformed PDF/JSON/XML/XLSX inputs.
- [ ] Test repeated processing without refreshing.
- [ ] Test cancellation/navigation during an operation where supported.
- [ ] Verify error messages do not expose stack traces to ordinary users.
- [ ] Verify no fake download or success message occurs after failure.
- [ ] Run `npm audit` and review each finding; do not blindly run `npm audit fix --force`.

## 22. Cross-browser and responsive checks

- [ ] Current Chrome on Windows.
- [ ] Current Edge on Windows.
- [ ] Firefox if available.
- [ ] Safari if available.
- [ ] Desktop viewport (1920px wide).
- [ ] Laptop viewport (1366px wide).
- [ ] Tablet viewport (768px wide).
- [ ] Mobile viewport (390px wide).
- [ ] Mobile viewport (320px wide).
- [ ] Keyboard-only navigation through main controls.
- [ ] Browser zoom at 125% and 150%.

## 23. Git/GitHub workflow verification

- [ ] `git status` is clean before starting a feature.
- [ ] Create a dedicated feature branch.
- [ ] Make one focused feature change.
- [ ] Inspect `git diff` before staging.
- [ ] Stage only intended files.
- [ ] Inspect `git diff --staged`.
- [ ] Commit with a meaningful conventional message.
- [ ] Push the feature branch to GitHub.
- [ ] Open a Pull Request with purpose and test evidence.
- [ ] Review the PR diff and changed files.
- [ ] Resolve a review comment and push an update.
- [ ] Merge the PR and sync local main.
- [ ] Practise resolving a documentation merge conflict.
- [ ] Create an issue with reproduction steps and acceptance criteria.
- [ ] Link issue and PR.
- [ ] Update CHANGELOG and version for a release.
- [ ] Create an annotated Git tag.
- [ ] Publish a GitHub Release with test results and known limitations.

## 24. Release sign-off

- [ ] All automated checks pass.
- [ ] All applicable manual checks are completed.
- [ ] Known limitations are documented honestly.
- [ ] README, FEATURES, SECURITY and CHANGELOG are current.
- [ ] No local test fixtures or private files are committed.
- [ ] No accidental secrets or `.env` files are committed.
- [ ] Production build has been tested in a browser.
- [ ] Git working tree is clean after release commit/tag.

## Test record

| Field | Value |
|---|---|
| VP version | 1.0.3 |
| Date |  |
| OS |  |
| Browser/version |  |
| Automated checks |  |
| Manual checks completed |  |
| Known failures |  |
| Tester |  |
