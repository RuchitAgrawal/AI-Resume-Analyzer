// Type definitions for resume parsing

export interface ParsedResumeFields {
  name?: string;
  email?: string;
  phone?: string;
  skills: string[];
  education: string[];
  workExperience: string[];
  certifications?: string[];
  languages?: string[];
  summary?: string;
}

export interface ParsedResumeResponse {
  text: string;
  fields: ParsedResumeFields;
  status: 'success' | 'error';
  message?: string;
  fileType?: 'pdf' | 'docx';
  metadata?: {
    pageCount?: number;
    wordCount?: number;
    characterCount?: number;
  };
}

export interface ResumeParseError {
  status: 'error';
  message: string;
  error?: string;
}

export type ResumeParseResult = ParsedResumeResponse | ResumeParseError;
