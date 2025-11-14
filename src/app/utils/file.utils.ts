import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const downloadAsPDF = (content_id: string, output_file: string) => {
  const resume = document.getElementById(content_id);

  if (resume) {
    html2canvas(resume).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');

      const imgWidthPx = canvas.width;
      const imgHeightPx = canvas.height;

      // Convert pixels to mm (1 px = 0.264583 mm)
      const pdfWidth = 210; // A4 width in mm
      const pdfHeight = (imgHeightPx * pdfWidth) / imgWidthPx;
      const pdf = new jsPDF('p', 'mm', [pdfWidth, pdfHeight]);

      // const imgData = canvas.toDataURL('image/png');
      // const pdf = new jsPDF('p', 'mm', 'a4');

      // const imgProps = pdf.getImageProperties(imgData);
      // const pdfWidth = pdf.internal.pageSize.getWidth();
      // const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(output_file + '.pdf');
    });
  }
};
export const downloadAsPDF1 = async (
  content_id: string,
  output_file: string
): Promise<void> => {
  // downloadAsPDFMultiPage(content_id, output_file);
  // return;
  try {
    const resume: any = document.getElementById(content_id);

    if (!resume) {
      throw new Error(`Element with ID '${content_id}' not found`);
    }

    // Show loading indicator (optional)
    const loadingElement = document.createElement('div');
    loadingElement.innerHTML = 'Generating PDF...';
    loadingElement.style.cssText = `
      position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
      background: rgba(0,0,0,0.8); color: white; padding: 20px; border-radius: 8px;
      z-index: 9999; font-family: Arial, sans-serif;
    `;
    document.body.appendChild(loadingElement);

    // Enhanced html2canvas options for better quality
    const canvas = await html2canvas(resume, {
      scale: 2, // Higher resolution
      useCORS: true, // Handle cross-origin images
      allowTaint: false,
      backgroundColor: '#ffffff',
      logging: false,
      width: resume.scrollWidth,
      height: resume.scrollHeight,
      scrollX: 0,
      scrollY: 0,
    });

    const imgData = canvas.toDataURL('image/png', 1.0); // Max quality

    const imgWidthPx = canvas.width;
    const imgHeightPx = canvas.height;

    // A4 dimensions in mm
    const a4Width = 210;
    const a4Height = 297;

    // Calculate scaled dimensions to fit A4 while maintaining aspect ratio
    const imgAspectRatio = imgWidthPx / imgHeightPx;
    const a4AspectRatio = a4Width / a4Height;

    let pdfWidth, pdfHeight;

    if (imgAspectRatio > a4AspectRatio) {
      // Image is wider than A4 - fit to width
      pdfWidth = a4Width;
      pdfHeight = a4Width / imgAspectRatio;
    } else {
      // Image is taller than A4 - fit to height
      pdfHeight = a4Height;
      pdfWidth = a4Height * imgAspectRatio;
    }

    // Center the image on A4 page
    const xOffset = (a4Width - pdfWidth) / 2;
    const yOffset = (a4Height - pdfHeight) / 2;

    const pdf: any = new jsPDF('p', 'mm', 'a4');

    // Add image centered on the page
    pdf.addImage(imgData, 'PNG', xOffset, yOffset, pdfWidth, pdfHeight);

    // Add metadata (check if methods exist)
    try {
      if (typeof pdf.setCreator === 'function') {
        pdf.setCreator('Resume Generator');
      }
      if (typeof pdf.setTitle === 'function') {
        pdf.setTitle(`${output_file} - Resume`);
      }
      if (typeof pdf.setSubject === 'function') {
        pdf.setSubject('Professional Resume');
      }

      // Alternative metadata approach for newer jsPDF versions
      if (pdf.setProperties && typeof pdf.setProperties === 'function') {
        pdf.setProperties({
          title: `${output_file} - Resume`,
          subject: 'Professional Resume',
          author: 'Resume Generator',
          creator: 'Resume Generator',
        });
      }
    } catch (metadataError) {
      console.warn('Could not set PDF metadata:', metadataError);
      // Continue without metadata - not critical
    }

    // Clean filename
    const cleanFilename = output_file.replace(/[^a-zA-Z0-9_-]/g, '_');

    // Download the PDF
    pdf.save(`${cleanFilename}.pdf`);

    // Remove loading indicator
    document.body.removeChild(loadingElement);

    console.log('PDF generated successfully!');
  } catch (error) {
    console.error('Error generating PDF:', error);

    // Remove loading indicator if it exists
    const loadingElement: any = document.querySelector(
      '[style*="position: fixed"]'
    );
    if (loadingElement) {
      document.body.removeChild(loadingElement);
    }

    // Show user-friendly error message
    alert('Failed to generate PDF. Please try again.');

    throw error; // Re-throw for caller to handle if needed
  }
};

// Alternative version with multiple pages for long content
export const downloadAsPDFMultiPage = async (
  content_id: string,
  output_file: string
): Promise<void> => {
  try {
    const resume = document.getElementById(content_id);

    if (!resume) {
      throw new Error(`Element with ID '${content_id}' not found`);
    }

    const canvas = await html2canvas(resume, {
      scale: 2,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#ffffff',
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png', 1.0);
    const imgWidthPx = canvas.width;
    const imgHeightPx = canvas.height;

    const pdf: any = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // Calculate how the image fits
    const imgAspectRatio = imgWidthPx / imgHeightPx;
    const scaledWidth = pdfWidth;
    const scaledHeight = pdfWidth / imgAspectRatio;

    // If content fits on one page
    if (scaledHeight <= pdfHeight) {
      const yOffset = (pdfHeight - scaledHeight) / 2;
      pdf.addImage(imgData, 'PNG', 0, yOffset, scaledWidth, scaledHeight);
    } else {
      // Split into multiple pages
      const pageHeight = pdfHeight;
      const totalPages = Math.ceil(scaledHeight / pageHeight);

      for (let i = 0; i < totalPages; i++) {
        if (i > 0) pdf.addPage();

        const yPosition = -(i * pageHeight);
        pdf.addImage(imgData, 'PNG', 0, yPosition, scaledWidth, scaledHeight);
      }
    }

    try {
      if (typeof pdf.setCreator === 'function') {
        pdf.setCreator('Resume Generator');
      }
      if (typeof pdf.setTitle === 'function') {
        pdf.setTitle(`${output_file} - Resume`);
      }

      // Alternative metadata approach
      if (pdf.setProperties && typeof pdf.setProperties === 'function') {
        pdf.setProperties({
          title: `${output_file} - Resume`,
          subject: 'Professional Resume',
          author: 'Resume Generator',
          creator: 'Resume Generator',
        });
      }
    } catch (metadataError) {
      console.warn('Could not set PDF metadata:', metadataError);
    }

    const cleanFilename = output_file.replace(/[^a-zA-Z0-9_-]/g, '_');
    pdf.save(`${cleanFilename}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Failed to generate PDF. Please try again.');
    throw error;
  }
};
