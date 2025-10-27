import type { Route } from "./+types/test-ats";
import Navbar from "~/components/Navbar";
import ATSScorerDemo from "~/components/ATSScorerDemo";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ATS Scorer Test" },
    { name: "description", content: "Test the ATS scoring functionality" },
  ];
}

/**
 * Test page for the ATS scorer
 * Navigate to /test-ats to try it out
 */
export default function TestATS() {
  return (
    <main>
      <Navbar />
      
      <section className="main-section">
        <div className="page-heading py-16">
          <h1>ATS Scorer Test</h1>
          <h2>Compare your resume against a job description</h2>
        </div>

        <div className="w-full max-w-6xl">
          <ATSScorerDemo />
        </div>

        {/* Instructions */}
        <div className="mt-12 p-6 bg-white rounded-2xl shadow-lg max-w-6xl">
          <h3 className="text-xl font-bold text-gray-800 mb-4">How It Works</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-emerald-700 mb-2">Step 1: Input</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Paste your resume text in the left box</li>
                <li>Paste the job description in the right box</li>
                <li>Click "Calculate ATS Score"</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-emerald-700 mb-2">Step 2: Results</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>View your ATS score (0-100)</li>
                <li>See matched and missing keywords</li>
                <li>Get actionable feedback</li>
                <li>Follow recommendations to improve</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
            <h4 className="font-semibold text-emerald-800 mb-2">Scoring Criteria:</h4>
            <ul className="list-disc list-inside text-emerald-700 space-y-1">
              <li><strong>Keyword Matching:</strong> How many JD keywords appear in your resume</li>
              <li><strong>Format Quality:</strong> Resume structure and readability</li>
              <li><strong>Section Completeness:</strong> Presence of standard resume sections</li>
              <li><strong>Pass Threshold:</strong> 70% or higher to pass ATS screening</li>
            </ul>
          </div>

          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">API Endpoint:</h4>
            <code className="text-blue-700 text-sm">POST /api/ats-score</code>
            <p className="text-blue-600 text-sm mt-2">
              See ATS_SCORING_README.md for full API documentation
            </p>
          </div>

          <div className="mt-4 p-4 bg-purple-50 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-2">Features:</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
              <span className="text-purple-700 text-sm">✓ 150+ Skills Recognized</span>
              <span className="text-purple-700 text-sm">✓ Smart Keyword Matching</span>
              <span className="text-purple-700 text-sm">✓ Detailed Feedback</span>
              <span className="text-purple-700 text-sm">✓ Actionable Tips</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
