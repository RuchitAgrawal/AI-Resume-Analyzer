import { useState } from 'react';
import type { ATSScoreResult, ATSScoreError, SkillMatchInput } from '../../types/ats-scoring';

interface UseATSScorerInput {
  resumeText: string;
  jobDescription: string;
  resumeSkills?: string[];
  jobTitle?: string;
  passThreshold?: number;
}

interface UseATSScorerResult {
  calculateScore: (input: UseATSScorerInput) => Promise<ATSScoreResult | null>;
  isLoading: boolean;
  error: string | null;
  data: ATSScoreResult | null;
  reset: () => void;
}

/**
 * Custom hook to calculate ATS score using the backend API
 * @returns Scorer functions and state
 */
export function useATSScorer(): UseATSScorerResult {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<ATSScoreResult | null>(null);

  const calculateScore = async (input: UseATSScorerInput): Promise<ATSScoreResult | null> => {
    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      // Call API endpoint
      const response = await fetch('/api/ats-score', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
      });

      const result = await response.json();

      if (!response.ok || result.status === 'error') {
        const errorResult = result as ATSScoreError;
        throw new Error(errorResult.message || 'Failed to calculate ATS score');
      }

      const successResult = result as ATSScoreResult;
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
    calculateScore,
    isLoading,
    error,
    data,
    reset,
  };
}
