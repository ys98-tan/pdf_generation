const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('pdf-lib');

// -------- CONFIG --------
const inputFolder = './input_pdf';
const outputFolder = './output_pdf';
const pagesToRemove = [2, 4]; // Pages to remove (1-based index, e.g. 1 = first page)

// -------- MAIN --------
async function processAllPDFs() {
  if (!fs.existsSync(outputFolder)) {
    fs.mkdirSync(outputFolder, { recursive: true });
  }

  const files = fs.readdirSync(inputFolder).filter(f => f.endsWith('.pdf'));

  if (files.length === 0) {
    console.log('⚠️ No PDF files found in', inputFolder);
    return;
  }

  for (const file of files) {
    const inputPath = path.join(inputFolder, file);
    const outputPath = path.join(outputFolder, file.replace('.pdf', '.pdf'));

    console.log(`📄 Processing ${file}...`);
    await removePagesFromPDF(inputPath, outputPath, pagesToRemove);
  }

  console.log('✅ All PDFs processed successfully!');
}

// -------- FUNCTION TO REMOVE PAGES --------
async function removePagesFromPDF(inputPath, outputPath, removePages) {
  const existingPdfBytes = fs.readFileSync(inputPath);
  const pdfDoc = await PDFDocument.load(existingPdfBytes);
  const totalPages = pdfDoc.getPageCount();

  // Convert to zero-based indexes
  const removeIndexes = removePages.map(p => p - 1);

  const outputPdf = await PDFDocument.create();

  for (let i = 0; i < totalPages; i++) {
    if (!removeIndexes.includes(i)) {
      const [copiedPage] = await outputPdf.copyPages(pdfDoc, [i]);
      outputPdf.addPage(copiedPage);
    }
  }

  const pdfBytes = await outputPdf.save();
  fs.writeFileSync(outputPath, pdfBytes);

  console.log(`   ➜ Saved ${outputPath} (removed ${removePages.join(', ')})`);
}

// -------- RUN --------
processAllPDFs().catch(console.error);
