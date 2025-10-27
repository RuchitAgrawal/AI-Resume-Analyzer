import { useState } from 'react';
import type { ParsedResumeResponse, ResumeParseError } from '../../types/resume-parser';

interface UseResumeParserResult {
  parseResume: (file: File) => Promise<ParsedResumeResponse | null>;
  isLoading: boolean;
  error: string | null;
  data: ParsedResumeResponse | null;
  reset: () => void;
}

/**
 * Custom hook to parse resume files using the backend API
 * @returns Parser functions and state
 */
export function useResumeParser(): UseResumeParserResult {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<ParsedResumeResponse | null>(null);

  const parseResume = async (file: File): Promise<ParsedResumeResponse | null> => {
    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      // Create FormData
      const formData = new FormData();
      formData.append('resume', file);

      // Call API endpoint
      const response = await fetch('/api/parse-resume', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || result.status === 'error') {
        const errorResult = result as ResumeParseError;
        throw new Error(errorResult.message || 'Failed to parse resume');
      }

      const successResult = result as ParsedResumeResponse;
      setData(successResult);
      return successResult;

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setIsLoading(false);
    setError(null);
    setData(null);
  };

  return {
    parseResume,
    isLoading,
    error,
    data,
    reset,
  };
}
