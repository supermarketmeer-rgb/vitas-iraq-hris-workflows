import { domToPng } from 'modern-screenshot';
import { jsPDF } from 'jspdf';

export interface ExportPdfResult {
  blobUrl: string;
  filename: string;
  pageCount: number;
}

export async function exportWorkflowSheetsToPdf(
  sheetElements: HTMLElement[],
  filename: string,
  onProgress?: (current: number, total: number) => void
): Promise<ExportPdfResult> {
  if (sheetElements.length === 0) {
    throw new Error('لم يتم العثور على صفحات مخططات للتصدير.');
  }

  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  let pdf: jsPDF | null = null;
  const paddingPx = 24;

  for (let i = 0; i < sheetElements.length; i++) {
    const el = sheetElements[i];
    onProgress?.(i + 1, sheetElements.length);

    const width = Math.max(el.scrollWidth, el.offsetWidth, 800);
    const height = Math.max(el.scrollHeight, el.offsetHeight, 500);

    const dataUrl = await domToPng(el, {
      scale: 2,
      backgroundColor: '#ffffff',
      width,
      height,
      style: {
        margin: '0',
      },
    });

    const pageWidth = width + paddingPx * 2;
    const pageHeight = height + paddingPx * 2;
    const orientation = pageWidth >= pageHeight ? 'landscape' : 'portrait';

    if (!pdf) {
      pdf = new jsPDF({
        orientation,
        unit: 'px',
        format: [pageWidth, pageHeight],
        hotfixes: ['px_scaling'],
        compress: true,
      });
    } else {
      pdf.addPage([pageWidth, pageHeight], orientation);
    }

    pdf.addImage(dataUrl, 'PNG', paddingPx, paddingPx, width, height, undefined, 'FAST');
  }

  if (!pdf) {
    throw new Error('تعذر إنشاء ملف PDF.');
  }

  const blob = pdf.output('blob');
  const blobUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return {
    blobUrl,
    filename,
    pageCount: sheetElements.length,
  };
}
