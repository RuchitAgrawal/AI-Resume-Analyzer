// Type definitions for LLM-powered feedback

export interface LLMFeedbackInput {
  resumeText: string;
  jobDescription: string;
  matchedKeywords: string[];
  missingKeywords: string[];
  atsScore: number;
  scoreBreakdown?: {
    matchedKeywords: number;
    missingKeywords: number;
    totalKeywords: number;
    formatPenalty: number;
    sectionCompleteness: number;
  };
}

export interface LLMFeedbackResponse {
  summary: string;
  suggestions: string[];
  keywordImprovements: string[];
  formattingTips: string[];
  sectionEnhancements: string[];
  overallRecommendation: string;
  estimatedImpact: 'high' | 'medium' | 'low';
}

export interface LLMProviderConfig {
  provider: 'openai' | 'gemini' | 'anthropic';
  apiKey: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

export interface LLMGenerateResult {
  feedback: LLMFeedbackResponse;
  provider: string;
  model: string;
  tokensUsed?: number;
  status: 'success' | 'error';
  error?: string;
}

export type LLMGenerateError = {
  status: 'error';
  message: string;
  error?: string;
  fallbackUsed?: boolean;
};
