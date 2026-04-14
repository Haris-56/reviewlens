import sys
try:
    import fitz  # PyMuPDF
    import docx
except ImportError:
    print("Dependencies not installed yet.")
    sys.exit(1)

def extract_pdf(file_path):
    text = ""
    try:
        doc = fitz.open(file_path)
        for page in doc:
            text += page.get_text()
    except Exception as e:
        text = f"Error reading PDF: {e}"
    return text

def extract_docx(file_path):
    text = ""
    try:
        doc = docx.Document(file_path)
        for para in doc.paragraphs:
            text += para.text + "\n"
    except Exception as e:
        text = f"Error reading DOCX: {e}"
    return text

if __name__ == "__main__":
    pdf_text = extract_pdf("What I Want.pdf")
    docx_text = extract_docx("ReviewLens_Developer_Brief.docx")
    
    with open("extracted_requirements.md", "w", encoding="utf-8") as f:
        f.write("# What I Want.pdf\n\n")
        f.write(pdf_text)
        f.write("\n\n---\n\n")
        f.write("# ReviewLens_Developer_Brief.docx\n\n")
        f.write(docx_text)
        
    print("Extraction complete. See extracted_requirements.md")
