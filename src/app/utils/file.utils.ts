import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/** Capture a DOM node and download it as a single-page PDF. */
export const downloadAsPDF = (contentId: string, outputFile: string): void => {
  const resume = document.getElementById(contentId);
  if (!resume) {
    return;
  }

  html2canvas(resume, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
  }).then((canvas) => {
    const imgData = canvas.toDataURL('image/png');
    const pdfWidth = 210;
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    const pdf = new jsPDF('p', 'mm', [pdfWidth, pdfHeight]);
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${outputFile}.pdf`);
  });
};
