import type { Route } from "./+types/api.parse-resume";
import { parseResumeFile } from "~/lib/file-parsers";
import { ResumeFieldExtractor, calculateTextStats } from "~/lib/resume-parser";
import type { ParsedResumeResponse, ResumeParseError } from "../../types/resume-parser";

/**
 * API Route: POST /api/parse-resume
 * Accepts multipart/form-data with resume file (PDF or DOCX)
 * Returns parsed resume data with extracted fields
 */
export async function action({ request }: Route.ActionArgs) {
  try {
    // Parse multipart form data
    const formData = await request.formData();
    const file = formData.get('resume') as File;

    // Validate file exists
    if (!file) {
      const error: ResumeParseError = {
        status: 'error',
        message: 'No file uploaded. Please provide a resume file.',
      };
      return Response.json(error, { status: 400 });
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      const error: ResumeParseError = {
        status: 'error',
        message: 'File size exceeds 10MB limit. Please upload a smaller file.',
      };
      return Response.json(error, { status: 400 });
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Parse the file based on type
    let text: string;
    let fileType: 'pdf' | 'docx';

    try {
      const parseResult = await parseResumeFile(buffer, file.name);
      text = parseResult.text;
      fileType = parseResult.fileType;
    } catch (parseError) {
      const error: ResumeParseError = {
        status: 'error',
        message: parseError instanceof Error ? parseError.message : 'Failed to parse resume file',
        error: parseError instanceof Error ? parseError.toString() : undefined,
      };
      return Response.json(error, { status: 400 });
    }

    // Extract structured fields from text
    const extractor = new ResumeFieldExtractor(text);
    const fields = extractor.extractAllFields();

    // Calculate metadata
    const stats = calculateTextStats(text);
    const metadata = {
      ...stats,
      pageCount: fileType === 'pdf' ? Math.ceil(text.length / 3000) : undefined,
    };

    // Build successful response
    const response: ParsedResumeResponse = {
      text,
      fields,
      status: 'success',
      fileType,
      metadata,
      message: 'Resume parsed successfully',
    };

    return Response.json(response, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });

  } catch (error) {
    console.error('Resume parsing error:', error);
    
    const errorResponse: ResumeParseError = {
      status: 'error',
      message: 'An unexpected error occurred while parsing the resume',
      error: error instanceof Error ? error.message : 'Unknown error',
    };

    return Response.json(errorResponse, { status: 500 });
  }
}

/**
 * Handle GET requests - return API documentation
 */
export async function loader() {
  return Response.json({
    endpoint: '/api/parse-resume',
    method: 'POST',
    description: 'Parse resume files (PDF or DOCX) and extract structured data',
    contentType: 'multipart/form-data',
    parameters: {
      resume: 'File - The resume file to parse (PDF or DOCX, max 10MB)',
    },
    response: {
      text: 'string - Full text content of the resume',
      fields: {
        name: 'string - Extracted name',
        email: 'string - Extracted email',
        phone: 'string - Extracted phone number',
        skills: 'string[] - List of extracted skills',
        education: 'string[] - List of education entries',
        workExperience: 'string[] - List of work experience entries',
      },
      status: 'success | error',
      fileType: 'pdf | docx',
      metadata: {
        wordCount: 'number',
        characterCount: 'number',
        pageCount: 'number (PDF only)',
      },
    },
    example: {
      usage: 'POST with FormData containing "resume" file field',
    },
  });
}
