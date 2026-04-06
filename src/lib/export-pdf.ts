import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export type ExportMode = "continuous" | "paged";

export async function exportToPdf(
  element: HTMLElement,
  filename: string = "document.pdf",
  mode: ExportMode = "continuous"
) {
  const clone = element.cloneNode(true) as HTMLElement;
  clone.style.width = "794px";
  clone.style.position = "absolute";
  clone.style.left = "-9999px";
  clone.style.top = "0";
  document.body.appendChild(clone);

  try {
    // Scale 1.5 is enough for sharp text; 2 doubles file size for little gain
    const canvas = await html2canvas(clone, {
      scale: 1.5,
      useCORS: true,
      logging: false,
      backgroundColor: null,
      windowWidth: 794,
    });

    // JPEG at 85% quality is ~5-10x smaller than PNG for document content
    const imgData = canvas.toDataURL("image/jpeg", 0.85);
    const pdfWidthMM = 210;
    const imgHeightMM = (canvas.height * pdfWidthMM) / canvas.width;

    if (mode === "continuous") {
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [pdfWidthMM, imgHeightMM],
        compress: true,
      });
      pdf.addImage(imgData, "JPEG", 0, 0, pdfWidthMM, imgHeightMM, undefined, "FAST");
      pdf.save(filename);
    } else {
      const pdfHeightMM = 297;
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      let heightLeft = imgHeightMM;
      let position = 0;

      pdf.addImage(imgData, "JPEG", 0, position, pdfWidthMM, imgHeightMM, undefined, "FAST");
      heightLeft -= pdfHeightMM;

      while (heightLeft > 0) {
        position -= pdfHeightMM;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, pdfWidthMM, imgHeightMM, undefined, "FAST");
        heightLeft -= pdfHeightMM;
      }

      pdf.save(filename);
    }
  } finally {
    document.body.removeChild(clone);
  }
}
