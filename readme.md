# 📄 PDF Generation Tool

This Node.js project automates PDF manipulation — allowing you to duplicate pages or remove specific pages from multiple PDF files in bulk.

---

## 🚀 Features

* Process all PDFs inside a folder automatically

* Duplicate every page or the entire document multiple times

* Remove specific pages by page number

* Save generated PDFs into a separate output folder

* Fast, lightweight, and runs locally with Node.js

---

## 📂 Folder Structure
```
pdf_generation/
│
├── input_pdf/        # Folder containing source PDF files
├── output_pdf/       # Folder for processed PDFs
├── duplicate_pdfs.js  # Script for duplicating PDF pages
├── remove_pages.js    # Script for removing pages
└── README.md
```

---

## ⚙️ Installation
1. Clone the Repository
```
git clone https://github.com/ys98-tan/pdf_generation.git
cd pdf_generation
```

2. Install Dependencies
```
npm install pdf-lib
```

3. Prepare Folders

Make sure these folders exist:
```
input_pdfs/
output_pdfs/
```

Place your original PDF files inside input_pdfs/.

---

## 🧩 Usage
### 🔁 Duplicate PDF Pages

This script duplicates every page of each PDF multiple times.

Run:
```
node duplicate_pdfs.js
```

Edit this line inside duplicate_pdfs.js to choose how many times to repeat:
```
const copies = 5; // Number of times to repeat each PDF
```

Example output file:
```
output_pdfs/document_multi.pdf
```
### ❌ Remove Certain Pages

This script removes specific pages from each PDF file.

Run:
```
node remove_pages.js
```

Edit this line inside remove_pages.js to choose which pages to remove:
```
const pagesToRemove = [1, 3]; // Removes 1st and 3rd pages
```

Example output file:
```
output_pdfs/document_clean.pdf
```

---

## 🪶 Dependencies

* Node.js - ≥ v14
* pdf-lib

Install with:
```
npm install pdf-lib
```