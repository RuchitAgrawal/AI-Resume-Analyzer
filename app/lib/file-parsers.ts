/**
 * File parsers for PDF and DOCX resume files
 * Note: These parsers work in Node.js environment (server-side only)
 */

/**
 * Parse PDF file and extract text
 * @param buffer - PDF file buffer
 * @returns Extracted text from PDF
 */
export async function parsePDF(buffer: Buffer): Promise<string> {
  try {
    // Dynamic import to avoid bundling issues
    const pdfParse = (await import('pdf-parse')).default;
    const data = await pdfParse(buffer);
    return data.text;
  } catch (error) {
    throw new Error(`Failed to parse PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Parse DOCX file and extract text
 * @param buffer - DOCX file buffer
 * @returns Extracted text from DOCX
 */
export async function parseDOCX(buffer: Buffer): Promise<string> {
  try {
    // Dynamic import to avoid bundling issues
    const mammoth = await import('mammoth');
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  } catch (error) {
    throw new Error(`Failed to parse DOCX: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Detect file type from buffer
 * @param buffer - File buffer
 * @param filename - Original filename
 * @returns File type ('pdf' or 'docx')
 */
export function detectFileType(buffer: Buffer, filename: string): 'pdf' | 'docx' | 'unknown' {
  // Check file extension
  const ext = filename.toLowerCase().split('.').pop();
  
  if (ext === 'pdf') {
    // Verify PDF magic number
    const pdfHeader = buffer.toString('utf-8', 0, 4);
    if (pdfHeader === '%PDF') {
      return 'pdf';
    }
  }
  
  if (ext === 'docx' || ext === 'doc') {
    // DOCX files are ZIP archives, check for PK header
    const zipHeader = buffer.toString('hex', 0, 2);
    if (zipHeader === '504b') { // PK in hex
      return 'docx';
    }
  }
  
  return 'unknown';
}

/**
 * Parse resume file based on type
 * @param buffer - File buffer
 * @param filename - Original filename
 * @returns Extracted text and file type
 */
export async function parseResumeFile(
  buffer: Buffer,
  filename: string
): Promise<{ text: string; fileType: 'pdf' | 'docx' }> {
  const fileType = detectFileType(buffer, filename);
  
  if (fileType === 'unknown') {
    throw new Error('Unsupported file type. Please upload PDF or DOCX files only.');
  }
  
  let text: string;
  
  if (fileType === 'pdf') {
    text = await parsePDF(buffer);
  } else {
    text = await parseDOCX(buffer);
  }
  
  if (!text || text.trim().length === 0) {
    throw new Error('No text could be extracted from the file. The file may be empty or corrupted.');
  }
  
  return { text, fileType };
}
