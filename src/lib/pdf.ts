import { PDFDocument, degrees } from 'pdf-lib';
import JSZip from 'jszip';

export async function getPdfPageCount(file: File): Promise<number> { const doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: false }); return doc.getPageCount(); }
export async function mergePdfs(files: File[]): Promise<Uint8Array> {
  if (files.length < 2) throw new Error('Choose at least two PDF files to merge.');
  const out = await PDFDocument.create();
  for (const file of files) { const src = await PDFDocument.load(await file.arrayBuffer()); const pages = await out.copyPages(src, src.getPageIndices()); pages.forEach(p => out.addPage(p)); }
  return out.save();
}
export async function selectPdfPages(file: File, indices: number[]): Promise<Uint8Array> {
  if (!indices.length) throw new Error('Select at least one page.');
  const src = await PDFDocument.load(await file.arrayBuffer()); const out = await PDFDocument.create();
  const pages = await out.copyPages(src, indices); pages.forEach(p => out.addPage(p)); return out.save();
}
export async function splitPdf(file: File, ranges: number[][]): Promise<Blob> {
  const zip = new JSZip(); for (let i = 0; i < ranges.length; i++) zip.file(`${file.name.replace(/\.pdf$/i,'')}-part-${i+1}.pdf`, await selectPdfPages(file, ranges[i]));
  return zip.generateAsync({ type: 'blob' });
}
export async function organizePdf(file: File, order: number[], rotations: Record<number, number>, deleted: number[]): Promise<Uint8Array> {
  const src = await PDFDocument.load(await file.arrayBuffer()); const out = await PDFDocument.create();
  const indices = order.filter(i => !deleted.includes(i)); if (!indices.length) throw new Error('A PDF must contain at least one page.');
  const pages = await out.copyPages(src, indices); pages.forEach((p, i) => { const original = indices[i]; p.setRotation(degrees(((p.getRotation().angle + (rotations[original] || 0)) % 360 + 360) % 360)); out.addPage(p); });
  return out.save();
}
export async function imagesToPdf(files: File[], pageSize: string, orientation: string, margin: number): Promise<Uint8Array> {
  if (!files.length) throw new Error('Add at least one image.'); const out = await PDFDocument.create();
  for (const f of files) {
    const bytes = new Uint8Array(await f.arrayBuffer()); const image = /png/i.test(f.type) || /\.png$/i.test(f.name) ? await out.embedPng(bytes) : await out.embedJpg(bytes);
    const base = pageSize === 'A4' ? [595.28,841.89] : pageSize === 'Letter' ? [612,792] : [image.width + margin*2,image.height + margin*2];
    const [w,h] = orientation === 'landscape' ? [Math.max(...base),Math.min(...base)] : orientation === 'portrait' ? [Math.min(...base),Math.max(...base)] : base;
    const page = out.addPage([w,h]); const maxW=w-margin*2,maxH=h-margin*2,scale=Math.min(maxW/image.width,maxH/image.height); const iw=image.width*scale,ih=image.height*scale;
    page.drawImage(image,{x:(w-iw)/2,y:(h-ih)/2,width:iw,height:ih});
  }
  return out.save();
}
export async function flattenPdf(file: File): Promise<Uint8Array> {
  const doc = await PDFDocument.load(await file.arrayBuffer());
  try { const form = doc.getForm(); form.flatten(); } catch { /* PDFs without AcroForm fields need no form flattening. */ }
  return doc.save();
}
export function downloadBlob(blob: Blob | Uint8Array, filename: string, type = 'application/pdf') {
  const b = blob instanceof Blob ? blob : new Blob([new Uint8Array(blob).buffer as ArrayBuffer], { type }); const url = URL.createObjectURL(b); const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
