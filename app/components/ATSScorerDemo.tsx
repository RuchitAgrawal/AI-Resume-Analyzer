import { useState } from 'react';
import { useATSScorer } from '~/lib/use-ats-scorer';
import type { ATSScoreResult } from '../../types/ats-scoring';

/**
 * Demo component for ATS Scoring functionality
 */
export default function ATSScorerDemo() {
  const { calculateScore, isLoading, error, data, reset } = useATSScorer();
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');

  const handleCalculate = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      alert('Please provide both resume text and job description');
      return;
    }

    await calculateScore({
      resumeText,
      jobDescription,
      passThreshold: 70,
    });
  };

  const handleReset = () => {
    setResumeText('');
    setJobDescription('');
    reset();
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white rounded-2xl shadow-lg max-w-6xl mx-auto">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-gray-800">ATS Scorer Demo</h2>
        <p className="text-gray-600">
          Compare your resume against a job description to get an ATS score and feedback
        </p>
      </div>

      {/* Input Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Resume Text */}
        <div className="flex flex-col gap-2">
          <label htmlFor="resume-text" className="font-semibold text-gray-700">
            Resume Text
          </label>
          <textarea
            id="resume-text"
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your resume text here..."
            className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 min-h-[300px] font-mono text-sm"
          />
        </div>

        {/* Job Description */}
        <div className="flex flex-col gap-2">
          <label htmlFor="job-description" className="font-semibold text-gray-700">
            Job Description
          </label>
          <textarea
            id="job-description"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 min-h-[300px] font-mono text-sm"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleCalculate}
          disabled={isLoading || !resumeText.trim() || !jobDescription.trim()}
          className="primary-button disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Calculating...' : 'Calculate ATS Score'}
        </button>
        <button
          onClick={handleReset}
          className="px-6 py-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
        >
          Reset
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 font-semibold">Error:</p>
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {/* Results Display */}
      {data && <ATSScoreDisplay data={data} />}
    </div>
  );
}

/**
 * Component to display ATS score results
 */
function ATSScoreDisplay({ data }: { data: ATSScoreResult }) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-50 border-green-200';
    if (score >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-gray-50 rounded-lg">
      {/* Score Header */}
      <div className={`flex items-center justify-between p-6 border-2 rounded-lg ${getScoreBgColor(data.atsScore)}`}>
        <div>
          <h3 className="text-lg font-semibold text-gray-700">ATS Score</h3>
          <p className="text-sm text-gray-600">
            {data.atsPass ? '✓ Passes ATS' : '✗ Needs Improvement'}
          </p>
        </div>
        <div className="text-right">
          <div className={`text-5xl font-bold ${getScoreColor(data.atsScore)}`}>
            {data.atsScore}
          </div>
          <div className="text-sm text-gray-600">out of 100</div>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white rounded-lg border">
          <div className="text-2xl font-bold text-emerald-600">
            {data.scoreBreakdown.matchedKeywords}
          </div>
          <div className="text-sm text-gray-600">Matched Keywords</div>
        </div>
        <div className="p-4 bg-white rounded-lg border">
          <div className="text-2xl font-bold text-red-600">
            {data.scoreBreakdown.missingKeywords}
          </div>
          <div className="text-sm text-gray-600">Missing Keywords</div>
        </div>
        <div className="p-4 bg-white rounded-lg border">
          <div className="text-2xl font-bold text-blue-600">
            {data.scoreBreakdown.totalKeywords}
          </div>
          <div className="text-sm text-gray-600">Total Keywords</div>
        </div>
        <div className="p-4 bg-white rounded-lg border">
          <div className="text-2xl font-bold text-purple-600">
            {data.skillMatch.matchPercentage}%
          </div>
          <div className="text-sm text-gray-600">Match Rate</div>
        </div>
      </div>

      {/* Matched Keywords */}
      {data.skillMatch.matchedKeywords.length > 0 && (
        <div className="flex flex-col gap-2">
          <h4 className="font-semibold text-gray-700">✓ Matched Keywords</h4>
          <div className="flex flex-wrap gap-2">
            {data.skillMatch.matchedKeywords.map((keyword, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Missing Keywords */}
      {data.skillMatch.missingKeywords.length > 0 && (
        <div className="flex flex-col gap-2">
          <h4 className="font-semibold text-gray-700">✗ Missing Keywords</h4>
          <div className="flex flex-wrap gap-2">
            {data.skillMatch.missingKeywords.slice(0, 20).map((keyword, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm"
              >
                {keyword}
              </span>
            ))}
            {data.skillMatch.missingKeywords.length > 20 && (
              <span className="px-3 py-1 text-gray-600 text-sm">
                +{data.skillMatch.missingKeywords.length - 20} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Feedback */}
      {data.feedback.length > 0 && (
        <div className="flex flex-col gap-3">
          <h4 className="font-semibold text-gray-700">Feedback</h4>
          {data.feedback.map((item, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-lg border-l-4 ${
                item.category === 'critical'
                  ? 'bg-red-50 border-red-500'
                  : item.category === 'important'
                  ? 'bg-yellow-50 border-yellow-500'
                  : 'bg-blue-50 border-blue-500'
              }`}
            >
              <p className="font-semibold text-gray-800">{item.message}</p>
              {item.action && (
                <p className="text-sm text-gray-600 mt-1">
                  <strong>Action:</strong> {item.action}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Recommendations */}
      {data.recommendations.length > 0 && (
        <div className="flex flex-col gap-2">
          <h4 className="font-semibold text-gray-700">Recommendations</h4>
          <ul className="list-disc list-inside space-y-2">
            {data.recommendations.map((rec, idx) => (
              <li key={idx} className="text-gray-700">
                {rec}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
