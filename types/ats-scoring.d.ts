// Type definitions for ATS scoring and skill matching

export interface SkillMatchInput {
  resumeText: string;
  resumeSkills?: string[];
  jobDescription: string;
  jobTitle?: string;
}

export interface SkillMatchResult {
  matchedKeywords: string[];
  missingKeywords: string[];
  allKeywords: string[];
  resumeSkills: string[];
  matchPercentage: number;
}

export interface ATSScoreBreakdown {
  matchedKeywords: number;
  missingKeywords: number;
  totalKeywords: number;
  formatPenalty: number;
  sectionCompleteness: number;
}

export interface ATSFeedback {
  category: 'critical' | 'important' | 'suggestion';
  message: string;
  action?: string;
}

export interface ATSScoreResult {
  atsScore: number;
  scoreBreakdown: ATSScoreBreakdown;
  feedback: ATSFeedback[];
  atsPass: boolean;
  passThreshold: number;
  skillMatch: SkillMatchResult;
  recommendations: string[];
}

export interface ATSScoreError {
  status: 'error';
  message: string;
  error?: string;
}

export type ATSScoreResponse = ATSScoreResult | ATSScoreError;
