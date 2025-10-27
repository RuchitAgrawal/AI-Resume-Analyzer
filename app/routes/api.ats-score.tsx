import type { Route } from "./+types/api.ats-score";
import { matchSkills } from "~/lib/skill-matcher";
import { calculateATSScore } from "~/lib/ats-scorer";
import type { ATSScoreError, ATSScoreResult } from "../../types/ats-scoring";

/**
 * API Route: POST /api/ats-score
 * Calculates ATS score by matching resume with job description
 */
export async function action({ request }: Route.ActionArgs) {
  try {
    // Parse JSON request body
    const body = await request.json();

    // Validate required fields
    if (!body.resumeText || typeof body.resumeText !== 'string') {
      const error: ATSScoreError = {
        status: 'error',
        message: 'Missing or invalid resumeText field',
      };
      return Response.json(error, { status: 400 });
    }

    if (!body.jobDescription || typeof body.jobDescription !== 'string') {
      const error: ATSScoreError = {
        status: 'error',
        message: 'Missing or invalid jobDescription field',
      };
      return Response.json(error, { status: 400 });
    }

    // Extract parameters
    const {
      resumeText,
      jobDescription,
      resumeSkills = [],
      jobTitle,
      passThreshold = 70,
    } = body;

    // Step 1: Match skills between resume and job description
    const skillMatch = matchSkills({
      resumeText,
      jobDescription,
      resumeSkills,
      jobTitle,
    });

    // Step 2: Calculate ATS score with feedback
    const atsResult = calculateATSScore(
      skillMatch,
      resumeText,
      jobDescription,
      passThreshold
    );

    // Return successful response
    return Response.json(atsResult, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });

  } catch (error) {
    console.error('ATS scoring error:', error);
    
    const errorResponse: ATSScoreError = {
      status: 'error',
      message: 'An unexpected error occurred while calculating ATS score',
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
    endpoint: '/api/ats-score',
    method: 'POST',
    description: 'Calculate ATS score by matching resume with job description',
    contentType: 'application/json',
    parameters: {
      resumeText: 'string (required) - Full text of the resume',
      jobDescription: 'string (required) - Job description text',
      resumeSkills: 'string[] (optional) - Pre-extracted resume skills',
      jobTitle: 'string (optional) - Job title',
      passThreshold: 'number (optional, default: 70) - ATS pass threshold percentage',
    },
    response: {
      atsScore: 'number - Overall ATS score (0-100)',
      scoreBreakdown: {
        matchedKeywords: 'number - Count of matched keywords',
        missingKeywords: 'number - Count of missing keywords',
        totalKeywords: 'number - Total keywords in job description',
        formatPenalty: 'number - Points deducted for formatting issues',
        sectionCompleteness: 'number - Bonus points for complete sections',
      },
      feedback: 'ATSFeedback[] - Detailed feedback with categories and actions',
      atsPass: 'boolean - Whether resume passes ATS threshold',
      passThreshold: 'number - The threshold used',
      skillMatch: {
        matchedKeywords: 'string[] - Keywords found in both resume and JD',
        missingKeywords: 'string[] - Keywords in JD but not in resume',
        allKeywords: 'string[] - All keywords from job description',
        resumeSkills: 'string[] - All skills found in resume',
        matchPercentage: 'number - Percentage of keywords matched',
      },
      recommendations: 'string[] - Actionable recommendations',
    },
    example: {
      request: {
        resumeText: 'Full resume text...',
        jobDescription: 'Job description text...',
        resumeSkills: ['Python', 'React', 'SQL'],
        passThreshold: 70,
      },
      response: {
        atsScore: 75,
        atsPass: true,
        scoreBreakdown: {
          matchedKeywords: 8,
          missingKeywords: 3,
          totalKeywords: 11,
          formatPenalty: 5,
          sectionCompleteness: 8,
        },
      },
    },
  });
}
