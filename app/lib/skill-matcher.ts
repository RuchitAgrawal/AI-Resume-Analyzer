import type { SkillMatchInput, SkillMatchResult } from '../../types/ats-scoring';
import { SkillExtractor, createSkillExtractor } from './skill-extractor';

/**
 * Skill Matcher - Compares resume skills with job description requirements
 */
export class SkillMatcher {
  private extractor: SkillExtractor;

  constructor(customSkills?: string[]) {
    this.extractor = createSkillExtractor(customSkills);
  }

  /**
   * Match skills between resume and job description
   */
  matchSkills(input: SkillMatchInput): SkillMatchResult {
    // Extract skills from resume
    let resumeSkills: string[];
    if (input.resumeSkills && input.resumeSkills.length > 0) {
      // Use pre-extracted skills if available
      resumeSkills = input.resumeSkills;
      
      // Also extract from text to catch any missed skills
      const extractedSkills = this.extractor.extractFromText(input.resumeText);
      resumeSkills = this.deduplicateSkills([...resumeSkills, ...extractedSkills]);
    } else {
      // Extract from resume text
      resumeSkills = this.extractor.extractFromText(input.resumeText);
    }

    // Extract keywords from job description
    const jdKeywords = this.extractor.extractKeywordsFromJD(input.jobDescription);

    // Find matches and misses
    const { matched, missing } = this.compareSkills(resumeSkills, jdKeywords);

    // Calculate match percentage
    const matchPercentage = jdKeywords.length > 0 
      ? Math.round((matched.length / jdKeywords.length) * 100)
      : 0;

    return {
      matchedKeywords: matched,
      missingKeywords: missing,
      allKeywords: jdKeywords,
      resumeSkills: resumeSkills,
      matchPercentage,
    };
  }

  /**
   * Compare resume skills with JD keywords
   */
  private compareSkills(
    resumeSkills: string[],
    jdKeywords: string[]
  ): { matched: string[]; missing: string[] } {
    const matched: string[] = [];
    const missing: string[] = [];

    // Normalize for comparison
    const normalizedResumeSkills = resumeSkills.map(s => s.toLowerCase());

    for (const keyword of jdKeywords) {
      const normalizedKeyword = keyword.toLowerCase();
      
      if (normalizedResumeSkills.includes(normalizedKeyword)) {
        matched.push(keyword);
      } else {
        // Check for partial matches or synonyms
        const hasPartialMatch = normalizedResumeSkills.some(skill => 
          skill.includes(normalizedKeyword) || normalizedKeyword.includes(skill)
        );
        
        if (hasPartialMatch) {
          matched.push(keyword);
        } else {
          missing.push(keyword);
        }
      }
    }

    return { matched, missing };
  }

  /**
   * Deduplicate skills (case-insensitive)
   */
  private deduplicateSkills(skills: string[]): string[] {
    const seen = new Map<string, string>();
    
    for (const skill of skills) {
      const normalized = skill.toLowerCase();
      if (!seen.has(normalized)) {
        seen.set(normalized, skill); // Keep original casing
      }
    }
    
    return Array.from(seen.values());
  }

  /**
   * Get skill categories for better organization
   */
  categorizeSkills(skills: string[]): {
    technical: string[];
    soft: string[];
    other: string[];
  } {
    const technical: string[] = [];
    const soft: string[] = [];
    const other: string[] = [];

    const technicalSet = new Set(
      ['JavaScript', 'Python', 'Java', 'React', 'Node.js', 'SQL', 'AWS', 'Docker']
        .map(s => s.toLowerCase())
    );
    
    const softSet = new Set(
      ['Communication', 'Leadership', 'Teamwork', 'Problem Solving']
        .map(s => s.toLowerCase())
    );

    for (const skill of skills) {
      const normalized = skill.toLowerCase();
      
      if (technicalSet.has(normalized)) {
        technical.push(skill);
      } else if (softSet.has(normalized)) {
        soft.push(skill);
      } else {
        // Check if it looks technical (contains certain keywords)
        if (this.isTechnicalSkill(skill)) {
          technical.push(skill);
        } else if (this.isSoftSkill(skill)) {
          soft.push(skill);
        } else {
          other.push(skill);
        }
      }
    }

    return { technical, soft, other };
  }

  /**
   * Check if skill is technical
   */
  private isTechnicalSkill(skill: string): boolean {
    const technicalIndicators = [
      'js', 'py', 'java', 'sql', 'api', 'cloud', 'data', 'web',
      'mobile', 'framework', 'library', 'database', 'server'
    ];
    
    const lower = skill.toLowerCase();
    return technicalIndicators.some(indicator => lower.includes(indicator));
  }

  /**
   * Check if skill is soft skill
   */
  private isSoftSkill(skill: string): boolean {
    const softIndicators = [
      'communication', 'leadership', 'team', 'management', 'problem',
      'critical', 'analytical', 'creative', 'collaborative'
    ];
    
    const lower = skill.toLowerCase();
    return softIndicators.some(indicator => lower.includes(indicator));
  }
}

/**
 * Factory function to create skill matcher
 */
export function createSkillMatcher(customSkills?: string[]): SkillMatcher {
  return new SkillMatcher(customSkills);
}

/**
 * Quick function to match skills
 */
export function matchSkills(input: SkillMatchInput): SkillMatchResult {
  const matcher = createSkillMatcher();
  return matcher.matchSkills(input);
}
