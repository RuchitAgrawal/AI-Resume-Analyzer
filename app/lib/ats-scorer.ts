import type { 
  SkillMatchResult, 
  ATSScoreResult, 
  ATSScoreBreakdown, 
  ATSFeedback 
} from '../../types/ats-scoring';

/**
 * ATS Scorer - Calculates ATS score and generates feedback
 */
export class ATSScorer {
  private passThreshold: number;

  constructor(passThreshold: number = 70) {
    this.passThreshold = passThreshold;
  }

  /**
   * Calculate comprehensive ATS score
   */
  calculateScore(
    skillMatch: SkillMatchResult,
    resumeText: string,
    jobDescription: string
  ): ATSScoreResult {
    // Base score from keyword matching
    const baseScore = this.calculateBaseScore(skillMatch);

    // Format penalty (check for formatting issues)
    const formatPenalty = this.calculateFormatPenalty(resumeText);

    // Section completeness bonus
    const sectionBonus = this.calculateSectionCompleteness(resumeText);

    // Calculate final score
    let finalScore = baseScore - formatPenalty + sectionBonus;
    finalScore = Math.max(0, Math.min(100, finalScore)); // Clamp between 0-100

    // Build score breakdown
    const scoreBreakdown: ATSScoreBreakdown = {
      matchedKeywords: skillMatch.matchedKeywords.length,
      missingKeywords: skillMatch.missingKeywords.length,
      totalKeywords: skillMatch.allKeywords.length,
      formatPenalty,
      sectionCompleteness: sectionBonus,
    };

    // Generate feedback
    const feedback = this.generateFeedback(skillMatch, formatPenalty, sectionBonus, resumeText);

    // Generate recommendations
    const recommendations = this.generateRecommendations(skillMatch, finalScore);

    // Determine pass/fail
    const atsPass = finalScore >= this.passThreshold;

    return {
      atsScore: Math.round(finalScore),
      scoreBreakdown,
      feedback,
      atsPass,
      passThreshold: this.passThreshold,
      skillMatch,
      recommendations,
    };
  }

  /**
   * Calculate base score from keyword matching
   */
  private calculateBaseScore(skillMatch: SkillMatchResult): number {
    if (skillMatch.allKeywords.length === 0) {
      return 50; // Default score if no keywords
    }

    // Formula: (matched / total) * 100
    const matchRatio = skillMatch.matchedKeywords.length / skillMatch.allKeywords.length;
    return matchRatio * 100;
  }

  /**
   * Calculate format penalty
   */
  private calculateFormatPenalty(resumeText: string): number {
    let penalty = 0;

    // Check for excessive special characters (might indicate poor formatting)
    const specialCharRatio = (resumeText.match(/[^a-zA-Z0-9\s]/g) || []).length / resumeText.length;
    if (specialCharRatio > 0.15) {
      penalty += 5;
    }

    // Check for very short resume (might be incomplete)
    if (resumeText.length < 500) {
      penalty += 10;
    }

    // Check for very long resume (might be too verbose)
    if (resumeText.length > 10000) {
      penalty += 5;
    }

    // Check for lack of structure (no line breaks)
    const lineBreaks = (resumeText.match(/\n/g) || []).length;
    if (lineBreaks < 10) {
      penalty += 5;
    }

    return Math.min(penalty, 20); // Cap at 20 points
  }

  /**
   * Calculate section completeness bonus
   */
  private calculateSectionCompleteness(resumeText: string): number {
    let bonus = 0;
    const lowerText = resumeText.toLowerCase();

    // Check for standard resume sections
    const sections = {
      experience: /\b(experience|work history|employment|professional experience)\b/,
      education: /\b(education|academic|qualification|degree)\b/,
      skills: /\b(skills|technical skills|competencies|expertise)\b/,
      summary: /\b(summary|objective|profile|about)\b/,
      contact: /\b(email|phone|contact|linkedin)\b/,
    };

    let sectionsFound = 0;
    for (const [section, regex] of Object.entries(sections)) {
      if (regex.test(lowerText)) {
        sectionsFound++;
      }
    }

    // Award bonus based on sections found
    bonus = (sectionsFound / Object.keys(sections).length) * 10;

    return Math.round(bonus);
  }

  /**
   * Generate detailed feedback
   */
  private generateFeedback(
    skillMatch: SkillMatchResult,
    formatPenalty: number,
    sectionBonus: number,
    resumeText: string
  ): ATSFeedback[] {
    const feedback: ATSFeedback[] = [];

    // Critical feedback for low match rate
    if (skillMatch.matchPercentage < 50) {
      feedback.push({
        category: 'critical',
        message: `Only ${skillMatch.matchPercentage}% of required keywords found in your resume.`,
        action: 'Add more relevant skills and keywords from the job description.',
      });
    }

    // Missing keywords feedback
    if (skillMatch.missingKeywords.length > 0) {
      const topMissing = skillMatch.missingKeywords.slice(0, 5);
      feedback.push({
        category: skillMatch.missingKeywords.length > 10 ? 'critical' : 'important',
        message: `Missing ${skillMatch.missingKeywords.length} important keywords.`,
        action: `Consider adding: ${topMissing.join(', ')}${skillMatch.missingKeywords.length > 5 ? ', and more' : ''}.`,
      });
    }

    // Format feedback
    if (formatPenalty > 10) {
      feedback.push({
        category: 'important',
        message: 'Resume formatting needs improvement.',
        action: 'Use clear sections, bullet points, and avoid excessive special characters.',
      });
    }

    // Section completeness feedback
    if (sectionBonus < 5) {
      feedback.push({
        category: 'important',
        message: 'Resume is missing standard sections.',
        action: 'Include sections: Experience, Education, Skills, Summary, and Contact Information.',
      });
    }

    // Length feedback
    if (resumeText.length < 500) {
      feedback.push({
        category: 'important',
        message: 'Resume appears too short.',
        action: 'Expand your experience descriptions and add more details about your accomplishments.',
      });
    }

    // Positive feedback
    if (skillMatch.matchPercentage >= 70) {
      feedback.push({
        category: 'suggestion',
        message: 'Good keyword match! Your resume aligns well with the job requirements.',
        action: 'Continue to tailor your resume for each specific job application.',
      });
    }

    return feedback;
  }

  /**
   * Generate actionable recommendations
   */
  private generateRecommendations(
    skillMatch: SkillMatchResult,
    score: number
  ): string[] {
    const recommendations: string[] = [];

    // Score-based recommendations
    if (score < 50) {
      recommendations.push('Your resume needs significant improvements to pass ATS screening.');
      recommendations.push('Focus on adding relevant keywords and skills from the job description.');
    } else if (score < 70) {
      recommendations.push('Your resume has potential but needs optimization.');
      recommendations.push('Add more specific examples of your experience with the required skills.');
    } else if (score < 85) {
      recommendations.push('Your resume is good and likely to pass ATS screening.');
      recommendations.push('Fine-tune by adding a few more relevant keywords.');
    } else {
      recommendations.push('Excellent! Your resume is well-optimized for ATS.');
      recommendations.push('Make sure your accomplishments are quantified with metrics.');
    }

    // Skill-specific recommendations
    if (skillMatch.missingKeywords.length > 0) {
      const technicalMissing = skillMatch.missingKeywords.filter(k => 
        this.isTechnicalKeyword(k)
      );
      
      if (technicalMissing.length > 0) {
        recommendations.push(
          `Add technical skills: ${technicalMissing.slice(0, 3).join(', ')}`
        );
      }
    }

    // General best practices
    recommendations.push('Use action verbs to describe your achievements (e.g., "Led", "Developed", "Improved").');
    recommendations.push('Quantify your accomplishments with numbers and percentages where possible.');
    recommendations.push('Tailor your resume for each job application.');

    return recommendations;
  }

  /**
   * Check if keyword is technical
   */
  private isTechnicalKeyword(keyword: string): boolean {
    const technicalIndicators = [
      'js', 'py', 'java', 'sql', 'api', 'cloud', 'aws', 'azure',
      'react', 'angular', 'node', 'python', 'docker', 'kubernetes'
    ];
    
    const lower = keyword.toLowerCase();
    return technicalIndicators.some(indicator => lower.includes(indicator));
  }

  /**
   * Set custom pass threshold
   */
  setPassThreshold(threshold: number): void {
    this.passThreshold = Math.max(0, Math.min(100, threshold));
  }

  /**
   * Get current pass threshold
   */
  getPassThreshold(): number {
    return this.passThreshold;
  }
}

/**
 * Factory function to create ATS scorer
 */
export function createATSScorer(passThreshold?: number): ATSScorer {
  return new ATSScorer(passThreshold);
}

/**
 * Quick function to calculate ATS score
 */
export function calculateATSScore(
  skillMatch: SkillMatchResult,
  resumeText: string,
  jobDescription: string,
  passThreshold?: number
): ATSScoreResult {
  const scorer = createATSScorer(passThreshold);
  return scorer.calculateScore(skillMatch, resumeText, jobDescription);
}
