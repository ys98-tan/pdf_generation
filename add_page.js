const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('pdf-lib');

// -------- CONFIG --------
const inputFolder = './input_pdf';
const outputFolder = './output_pdf';
const copies = 3;

// -------- MAIN --------
async function processAllPDFs() {
  // create output folder if not exist
  if (!fs.existsSync(outputFolder)) {
    fs.mkdirSync(outputFolder, { recursive: true });
  }

  // read all PDF files in input folder
  const files = fs.readdirSync(inputFolder).filter(f => f.endsWith('.pdf'));

  if (files.length === 0) {
    console.log('⚠️ No PDF files found in', inputFolder);
    return;
  }

  for (const file of files) {
    const inputPath = path.join(inputFolder, file);
    const outputPath = path.join(outputFolder, file);

    console.log(`📄 Processing ${file}...`);
    await duplicatePDFPages(inputPath, outputPath, copies);
  }

  console.log('✅ All PDFs processed successfully!');
}

async function duplicatePDFPages(inputPath, outputPath, copies) {
  const existingPdfBytes = fs.readFileSync(inputPath);
  const pdfDoc = await PDFDocument.load(existingPdfBytes);
  const outputPdf = await PDFDocument.create();

  const totalPages = pdfDoc.getPageCount();

  for (let i = 0; i < copies; i++) {
    const copiedPages = await outputPdf.copyPages(pdfDoc, [...Array(totalPages).keys()]);
    copiedPages.forEach(page => outputPdf.addPage(page));
  }

  const pdfBytes = await outputPdf.save();
  fs.writeFileSync(outputPath, pdfBytes);

  console.log(`   ➜ Saved ${outputPath} (${copies * totalPages} pages)`);
}

// -------- RUN --------
processAllPDFs().catch(console.error);
