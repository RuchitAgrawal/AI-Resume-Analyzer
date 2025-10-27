import type { Route } from "./+types/api.generate-feedback";
import { generateLLMFeedback } from "~/lib/llm-service";
import type { LLMFeedbackInput, LLMGenerateError } from "../../types/llm-feedback";

/**
 * API Route: POST /api/generate-feedback
 * Generates LLM-powered feedback for resume improvement
 */
export async function action({ request }: Route.ActionArgs) {
  try {
    // Parse JSON request body
    const body = await request.json();

    // Validate required fields
    if (!body.resumeText || typeof body.resumeText !== 'string') {
      const error: LLMGenerateError = {
        status: 'error',
        message: 'Missing or invalid resumeText field',
      };
      return Response.json(error, { status: 400 });
    }

    if (!body.jobDescription || typeof body.jobDescription !== 'string') {
      const error: LLMGenerateError = {
        status: 'error',
        message: 'Missing or invalid jobDescription field',
      };
      return Response.json(error, { status: 400 });
    }

    // Extract parameters
    const input: LLMFeedbackInput = {
      resumeText: body.resumeText,
      jobDescription: body.jobDescription,
      matchedKeywords: body.matchedKeywords || [],
      missingKeywords: body.missingKeywords || [],
      atsScore: body.atsScore || 0,
      scoreBreakdown: body.scoreBreakdown,
    };

    // Get LLM provider config from environment variables
    // For security, API keys should be in environment variables
    const provider = (process.env.LLM_PROVIDER || 'fallback') as 'openai' | 'gemini' | 'anthropic';
    const apiKey = process.env.LLM_API_KEY || '';

    // If no API key, use fallback
    if (!apiKey || provider === 'fallback') {
      console.log('No LLM API key found, using fallback feedback');
      const { LLMService } = await import('~/lib/llm-service');
      const service = new LLMService({ provider: 'openai', apiKey: '' });
      const fallbackFeedback = (service as any).getFallbackFeedback(input);
      
      return Response.json({
        feedback: fallbackFeedback,
        provider: 'fallback',
        model: 'static',
        status: 'success',
        fallbackUsed: true,
      }, { status: 200 });
    }

    // Generate feedback using LLM
    const result = await generateLLMFeedback(input, {
      provider,
      apiKey,
      model: process.env.LLM_MODEL,
      maxTokens: parseInt(process.env.LLM_MAX_TOKENS || '1500'),
      temperature: parseFloat(process.env.LLM_TEMPERATURE || '0.7'),
    });

    return Response.json(result, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });

  } catch (error) {
    console.error('Feedback generation error:', error);
    
    const errorResponse: LLMGenerateError = {
      status: 'error',
      message: 'An unexpected error occurred while generating feedback',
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
    endpoint: '/api/generate-feedback',
    method: 'POST',
    description: 'Generate LLM-powered feedback for resume improvement',
    contentType: 'application/json',
    parameters: {
      resumeText: 'string (required) - Full text of the resume',
      jobDescription: 'string (required) - Job description text',
      matchedKeywords: 'string[] (required) - Keywords found in both resume and JD',
      missingKeywords: 'string[] (required) - Keywords in JD but not in resume',
      atsScore: 'number (required) - Current ATS score',
      scoreBreakdown: 'object (optional) - Detailed score breakdown',
    },
    response: {
      feedback: {
        summary: 'string - Brief summary of strengths and weaknesses',
        suggestions: 'string[] - Actionable improvement suggestions',
        keywordImprovements: 'string[] - Specific keyword recommendations',
        formattingTips: 'string[] - Formatting improvement tips',
        sectionEnhancements: 'string[] - Section-specific suggestions',
        overallRecommendation: 'string - Overall recommendation paragraph',
        estimatedImpact: 'high|medium|low - Expected impact of changes',
      },
      provider: 'string - LLM provider used (openai/gemini/fallback)',
      model: 'string - Model name',
      status: 'success|error',
    },
    environmentVariables: {
      LLM_PROVIDER: 'openai|gemini|anthropic (default: fallback)',
      LLM_API_KEY: 'Your API key',
      LLM_MODEL: 'Model name (optional)',
      LLM_MAX_TOKENS: 'Max tokens (default: 1500)',
      LLM_TEMPERATURE: 'Temperature (default: 0.7)',
    },
    example: {
      request: {
        resumeText: 'Full resume text...',
        jobDescription: 'Job description...',
        matchedKeywords: ['Python', 'React'],
        missingKeywords: ['AWS', 'Docker'],
        atsScore: 65,
      },
      response: {
        feedback: {
          summary: 'Your resume demonstrates strong technical skills...',
          suggestions: ['Add AWS certification details...', '...'],
          keywordImprovements: ['Include "Docker" in your DevOps section...'],
          formattingTips: ['Use consistent bullet point formatting...'],
          sectionEnhancements: ['Expand your Skills section...'],
          overallRecommendation: 'With these improvements...',
          estimatedImpact: 'medium',
        },
        provider: 'openai',
        model: 'gpt-4-turbo-preview',
        status: 'success',
      },
    },
  });
}
