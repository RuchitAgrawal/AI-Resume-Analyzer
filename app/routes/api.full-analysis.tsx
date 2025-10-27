import type { Route } from "./+types/api.full-analysis";
import { parseResumeFile } from "~/lib/file-parsers";
import { matchSkills } from "~/lib/skill-matcher";
import { calculateATSScore } from "~/lib/ats-scorer";
import { generateLLMFeedback } from "~/lib/llm-service";

/**
 * API Route: POST /api/full-analysis
 * Complete end-to-end resume analysis pipeline
 * Combines parsing, skill matching, ATS scoring, and LLM feedback
 */
export async function action({ request }: Route.ActionArgs) {
  try {
    const formData = await request.formData();
    const file = formData.get('resume') as File;
    const jobDescription = formData.get('jobDescription') as string;
    const jobTitle = formData.get('jobTitle') as string;
    const useLLM = formData.get('useLLM') === 'true';

    // Validate inputs
    if (!file) {
      return Response.json({
        status: 'error',
        message: 'No resume file provided',
      }, { status: 400 });
    }

    if (!jobDescription) {
      return Response.json({
        status: 'error',
        message: 'No job description provided',
      }, { status: 400 });
    }

    // Step 1: Parse Resume
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    let resumeText: string;
    let fileType: 'pdf' | 'docx';
    
    try {
      const parseResult = await parseResumeFile(buffer, file.name);
      resumeText = parseResult.text;
      fileType = parseResult.fileType;
    } catch (error) {
      return Response.json({
        status: 'error',
        message: 'Failed to parse resume file',
        error: error instanceof Error ? error.message : 'Unknown error',
      }, { status: 400 });
    }

    // Step 2: Match Skills
    const skillMatch = matchSkills({
      resumeText,
      jobDescription,
      jobTitle,
    });

    // Step 3: Calculate ATS Score
    const atsResult = calculateATSScore(
      skillMatch,
      resumeText,
      jobDescription,
      70 // default threshold
    );

    // Step 4: Generate LLM Feedback (optional)
    let llmFeedback = null;
    if (useLLM) {
      const provider = (process.env.LLM_PROVIDER || 'fallback') as 'openai' | 'gemini' | 'anthropic';
      const apiKey = process.env.LLM_API_KEY || '';

      if (apiKey) {
        try {
          const llmResult = await generateLLMFeedback(
            {
              resumeText,
              jobDescription,
              matchedKeywords: skillMatch.matchedKeywords,
              missingKeywords: skillMatch.missingKeywords,
              atsScore: atsResult.atsScore,
              scoreBreakdown: atsResult.scoreBreakdown,
            },
            {
              provider,
              apiKey,
              model: process.env.LLM_MODEL,
              maxTokens: parseInt(process.env.LLM_MAX_TOKENS || '1500'),
              temperature: parseFloat(process.env.LLM_TEMPERATURE || '0.7'),
            }
          );
          llmFeedback = llmResult;
        } catch (error) {
          console.error('LLM feedback generation failed:', error);
          // Continue without LLM feedback
        }
      }
    }

    // Combine all results
    const fullAnalysis = {
      status: 'success',
      file: {
        name: file.name,
        type: fileType,
        size: file.size,
      },
      parsing: {
        textLength: resumeText.length,
        wordCount: resumeText.split(/\s+/).length,
      },
      skillMatching: skillMatch,
      atsScoring: atsResult,
      llmFeedback: llmFeedback || undefined,
      timestamp: new Date().toISOString(),
    };

    return Response.json(fullAnalysis, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });

  } catch (error) {
    console.error('Full analysis error:', error);
    
    return Response.json({
      status: 'error',
      message: 'An unexpected error occurred during analysis',
      error: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 });
  }
}

/**
 * Handle GET requests - return API documentation
 */
export async function loader() {
  return Response.json({
    endpoint: '/api/full-analysis',
    method: 'POST',
    description: 'Complete end-to-end resume analysis pipeline',
    contentType: 'multipart/form-data',
    parameters: {
      resume: 'File (required) - Resume file (PDF or DOCX)',
      jobDescription: 'string (required) - Job description text',
      jobTitle: 'string (optional) - Job title',
      useLLM: 'boolean (optional) - Whether to use LLM for feedback (default: false)',
    },
    response: {
      status: 'success|error',
      file: {
        name: 'string - Original filename',
        type: 'pdf|docx',
        size: 'number - File size in bytes',
      },
      parsing: {
        textLength: 'number - Extracted text length',
        wordCount: 'number - Word count',
      },
      skillMatching: {
        matchedKeywords: 'string[] - Matched keywords',
        missingKeywords: 'string[] - Missing keywords',
        allKeywords: 'string[] - All JD keywords',
        resumeSkills: 'string[] - All resume skills',
        matchPercentage: 'number - Match percentage',
      },
      atsScoring: {
        atsScore: 'number - ATS score (0-100)',
        scoreBreakdown: 'object - Detailed breakdown',
        feedback: 'ATSFeedback[] - Feedback items',
        atsPass: 'boolean - Pass/fail status',
        recommendations: 'string[] - Recommendations',
      },
      llmFeedback: 'object (optional) - LLM-generated feedback',
      timestamp: 'string - ISO timestamp',
    },
    pipeline: [
      '1. Parse Resume (PDF/DOCX → Text)',
      '2. Extract Skills (Resume + JD)',
      '3. Match Keywords',
      '4. Calculate ATS Score',
      '5. Generate LLM Feedback (optional)',
      '6. Return Combined Results',
    ],
    example: {
      usage: 'POST with FormData containing "resume" file and "jobDescription" text',
    },
  });
}
