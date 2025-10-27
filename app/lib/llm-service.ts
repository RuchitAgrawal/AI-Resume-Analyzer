/**
 * LLM Service - Integrates with OpenAI, Gemini, and other LLM providers
 * Provides semantic analysis and actionable resume feedback
 */

import type { 
  LLMFeedbackInput, 
  LLMFeedbackResponse, 
  LLMProviderConfig,
  LLMGenerateResult 
} from '../../types/llm-feedback';

/**
 * LLM Service Class
 * Supports multiple providers with fallback mechanisms
 */
export class LLMService {
  private config: LLMProviderConfig;

  constructor(config: LLMProviderConfig) {
    this.config = config;
  }

  /**
   * Generate feedback using LLM
   */
  async generateFeedback(input: LLMFeedbackInput): Promise<LLMGenerateResult> {
    try {
      // Build the prompt
      const prompt = this.buildPrompt(input);

      // Call the appropriate provider
      let response: string;
      switch (this.config.provider) {
        case 'openai':
          response = await this.callOpenAI(prompt);
          break;
        case 'gemini':
          response = await this.callGemini(prompt);
          break;
        case 'anthropic':
          response = await this.callAnthropic(prompt);
          break;
        default:
          throw new Error(`Unsupported provider: ${this.config.provider}`);
      }

      // Parse the response
      const feedback = this.parseResponse(response);

      return {
        feedback,
        provider: this.config.provider,
        model: this.config.model || 'default',
        status: 'success',
      };

    } catch (error) {
      console.error('LLM generation error:', error);
      
      // Return fallback feedback
      return {
        feedback: this.getFallbackFeedback(input),
        provider: 'fallback',
        model: 'static',
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  /**
   * Build context-rich prompt for LLM
   */
  private buildPrompt(input: LLMFeedbackInput): string {
    const {
      resumeText,
      jobDescription,
      matchedKeywords,
      missingKeywords,
      atsScore,
      scoreBreakdown,
    } = input;

    return `You are an expert resume consultant and ATS optimization specialist. Analyze the following resume against the job description and provide detailed, actionable feedback.

**Resume Text:**
${resumeText.substring(0, 3000)}${resumeText.length > 3000 ? '...' : ''}

**Job Description:**
${jobDescription.substring(0, 2000)}${jobDescription.length > 2000 ? '...' : ''}

**Current ATS Score:** ${atsScore}/100

**Matched Keywords (${matchedKeywords.length}):**
${matchedKeywords.slice(0, 20).join(', ')}

**Missing Keywords (${missingKeywords.length}):**
${missingKeywords.slice(0, 20).join(', ')}

${scoreBreakdown ? `**Score Breakdown:**
- Matched Keywords: ${scoreBreakdown.matchedKeywords}
- Missing Keywords: ${scoreBreakdown.missingKeywords}
- Format Penalty: ${scoreBreakdown.formatPenalty}
- Section Completeness: ${scoreBreakdown.sectionCompleteness}` : ''}

Please provide:
1. A brief summary (2-3 sentences) of the resume's strengths and weaknesses
2. 5-7 specific, actionable suggestions for improvement
3. 3-5 keyword improvement recommendations (which missing keywords to add and where)
4. 2-3 formatting tips for better ATS compatibility
5. 2-3 section enhancement suggestions (what to add/improve in each section)
6. An overall recommendation paragraph (3-4 sentences)
7. Estimated impact of implementing these changes (high/medium/low)

Format your response as JSON with this structure:
{
  "summary": "Brief summary here",
  "suggestions": ["suggestion 1", "suggestion 2", ...],
  "keywordImprovements": ["improvement 1", "improvement 2", ...],
  "formattingTips": ["tip 1", "tip 2", ...],
  "sectionEnhancements": ["enhancement 1", "enhancement 2", ...],
  "overallRecommendation": "Overall recommendation paragraph",
  "estimatedImpact": "high|medium|low"
}

Be specific, actionable, and encouraging. Focus on practical changes the candidate can make immediately.`;
  }

  /**
   * Call OpenAI API
   */
  private async callOpenAI(prompt: string): Promise<string> {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.config.apiKey}`,
      },
      body: JSON.stringify({
        model: this.config.model || 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: 'You are an expert resume consultant specializing in ATS optimization.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: this.config.maxTokens || 1500,
        temperature: this.config.temperature || 0.7,
        response_format: { type: 'json_object' },
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  }

  /**
   * Call Google Gemini API
   */
  private async callGemini(prompt: string): Promise<string> {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${this.config.model || 'gemini-pro'}:generateContent?key=${this.config.apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt,
            }],
          }],
          generationConfig: {
            temperature: this.config.temperature || 0.7,
            maxOutputTokens: this.config.maxTokens || 1500,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  }

  /**
   * Call Anthropic Claude API
   */
  private async callAnthropic(prompt: string): Promise<string> {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': this.config.apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: this.config.model || 'claude-3-sonnet-20240229',
        max_tokens: this.config.maxTokens || 1500,
        messages: [{
          role: 'user',
          content: prompt,
        }],
      }),
    });

    if (!response.ok) {
      throw new Error(`Anthropic API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.content[0].text;
  }

  /**
   * Parse LLM response into structured feedback
   */
  private parseResponse(response: string): LLMFeedbackResponse {
    try {
      // Try to parse as JSON
      const parsed = JSON.parse(response);
      
      return {
        summary: parsed.summary || '',
        suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
        keywordImprovements: Array.isArray(parsed.keywordImprovements) ? parsed.keywordImprovements : [],
        formattingTips: Array.isArray(parsed.formattingTips) ? parsed.formattingTips : [],
        sectionEnhancements: Array.isArray(parsed.sectionEnhancements) ? parsed.sectionEnhancements : [],
        overallRecommendation: parsed.overallRecommendation || '',
        estimatedImpact: parsed.estimatedImpact || 'medium',
      };
    } catch (error) {
      // If JSON parsing fails, try to extract information from text
      return this.parseTextResponse(response);
    }
  }

  /**
   * Parse text response (fallback for non-JSON responses)
   */
  private parseTextResponse(response: string): LLMFeedbackResponse {
    const lines = response.split('\n').filter(line => line.trim());
    
    return {
      summary: lines[0] || 'Unable to generate summary',
      suggestions: lines.slice(1, 8),
      keywordImprovements: [],
      formattingTips: [],
      sectionEnhancements: [],
      overallRecommendation: lines[lines.length - 1] || '',
      estimatedImpact: 'medium',
    };
  }

  /**
   * Get fallback feedback when LLM is unavailable
   */
  private getFallbackFeedback(input: LLMFeedbackInput): LLMFeedbackResponse {
    const { atsScore, missingKeywords, matchedKeywords } = input;

    let summary = '';
    let estimatedImpact: 'high' | 'medium' | 'low' = 'medium';

    if (atsScore < 50) {
      summary = 'Your resume needs significant improvements to pass ATS screening. Focus on adding relevant keywords and improving structure.';
      estimatedImpact = 'high';
    } else if (atsScore < 70) {
      summary = 'Your resume shows potential but requires optimization. Adding missing keywords and refining formatting will improve your chances.';
      estimatedImpact = 'medium';
    } else {
      summary = 'Your resume is well-optimized for ATS. Minor tweaks to keywords and formatting will further enhance it.';
      estimatedImpact = 'low';
    }

    const suggestions = [
      `Add ${Math.min(5, missingKeywords.length)} critical missing keywords: ${missingKeywords.slice(0, 5).join(', ')}`,
      'Use bullet points to describe your achievements with quantifiable metrics',
      'Ensure all standard resume sections are present: Summary, Experience, Education, Skills',
      'Match your skills section closely with the job description requirements',
      'Use action verbs to start each bullet point (Led, Developed, Improved, etc.)',
      'Keep formatting simple and ATS-friendly (avoid tables, images, complex layouts)',
      'Tailor your resume specifically for this job application',
    ];

    const keywordImprovements = missingKeywords.slice(0, 5).map(keyword => 
      `Add "${keyword}" to your skills section or work experience descriptions`
    );

    const formattingTips = [
      'Use standard section headings (Experience, Education, Skills)',
      'Avoid using tables, text boxes, or images',
      'Use a simple, clean font (Arial, Calibri, or Times New Roman)',
    ];

    const sectionEnhancements = [
      'Experience: Add 2-3 quantifiable achievements per role',
      'Skills: Include both technical and soft skills from the job description',
      'Summary: Write a 3-4 sentence summary highlighting your key qualifications',
    ];

    const overallRecommendation = `With an ATS score of ${atsScore}/100, ${
      atsScore >= 70 
        ? 'your resume is in good shape. Focus on fine-tuning keywords and adding specific achievements.'
        : 'there\'s room for improvement. Prioritize adding missing keywords and restructuring your content to better match the job requirements.'
    } Implementing these changes could improve your score by ${estimatedImpact === 'high' ? '20-30' : estimatedImpact === 'medium' ? '10-20' : '5-10'} points.`;

    return {
      summary,
      suggestions,
      keywordImprovements,
      formattingTips,
      sectionEnhancements,
      overallRecommendation,
      estimatedImpact,
    };
  }
}

/**
 * Factory function to create LLM service
 */
export function createLLMService(config: LLMProviderConfig): LLMService {
  return new LLMService(config);
}

/**
 * Quick function to generate feedback
 */
export async function generateLLMFeedback(
  input: LLMFeedbackInput,
  config: LLMProviderConfig
): Promise<LLMGenerateResult> {
  const service = createLLMService(config);
  return service.generateFeedback(input);
}
