import { useState } from 'react';
import { useResumeParser } from '~/lib/use-resume-parser';
import type { ParsedResumeResponse } from '../../types/resume-parser';

/**
 * Demo component showing how to use the resume parser
 * This can be integrated into your upload flow
 */
export default function ResumeParserDemo() {
  const { parseResume, isLoading, error, data, reset } = useResumeParser();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      reset();
    }
  };

  const handleParse = async () => {
    if (!selectedFile) return;
    await parseResume(selectedFile);
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white rounded-2xl shadow-lg max-w-4xl mx-auto">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-gray-800">Resume Parser Demo</h2>
        <p className="text-gray-600">Upload a PDF or DOCX resume to extract structured data</p>
      </div>

      {/* File Input */}
      <div className="flex flex-col gap-2">
        <label htmlFor="resume-file" className="font-semibold text-gray-700">
          Select Resume File
        </label>
        <input
          id="resume-file"
          type="file"
          accept=".pdf,.docx,.doc"
          onChange={handleFileChange}
          className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
        />
        {selectedFile && (
          <p className="text-sm text-gray-500">
            Selected: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
          </p>
        )}
      </div>

      {/* Parse Button */}
      <button
        onClick={handleParse}
        disabled={!selectedFile || isLoading}
        className="primary-button disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Parsing...' : 'Parse Resume'}
      </button>

      {/* Error Display */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 font-semibold">Error:</p>
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {/* Results Display */}
      {data && <ParsedResumeDisplay data={data} />}
    </div>
  );
}

/**
 * Component to display parsed resume data
 */
function ParsedResumeDisplay({ data }: { data: ParsedResumeResponse }) {
  const [showFullText, setShowFullText] = useState(false);

  return (
    <div className="flex flex-col gap-4 p-4 bg-gray-50 rounded-lg">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-800">Parsed Results</h3>
        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
          {data.fileType?.toUpperCase()}
        </span>
      </div>

      {/* Metadata */}
      {data.metadata && (
        <div className="flex gap-4 text-sm text-gray-600">
          <span>Words: {data.metadata.wordCount}</span>
          <span>Characters: {data.metadata.characterCount}</span>
          {data.metadata.pageCount && <span>Pages: ~{data.metadata.pageCount}</span>}
        </div>
      )}

      {/* Extracted Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name */}
        {data.fields.name && (
          <div className="flex flex-col gap-1">
            <span className="font-semibold text-gray-700">Name:</span>
            <span className="text-gray-900">{data.fields.name}</span>
          </div>
        )}

        {/* Email */}
        {data.fields.email && (
          <div className="flex flex-col gap-1">
            <span className="font-semibold text-gray-700">Email:</span>
            <span className="text-gray-900">{data.fields.email}</span>
          </div>
        )}

        {/* Phone */}
        {data.fields.phone && (
          <div className="flex flex-col gap-1">
            <span className="font-semibold text-gray-700">Phone:</span>
            <span className="text-gray-900">{data.fields.phone}</span>
          </div>
        )}
      </div>

      {/* Skills */}
      {data.fields.skills.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="font-semibold text-gray-700">Skills:</span>
          <div className="flex flex-wrap gap-2">
            {data.fields.skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.fields.education.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="font-semibold text-gray-700">Education:</span>
          <ul className="list-disc list-inside space-y-1">
            {data.fields.education.map((edu, idx) => (
              <li key={idx} className="text-gray-900">{edu}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Work Experience */}
      {data.fields.workExperience.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="font-semibold text-gray-700">Work Experience:</span>
          <ul className="list-disc list-inside space-y-1">
            {data.fields.workExperience.slice(0, 3).map((exp, idx) => (
              <li key={idx} className="text-gray-900 text-sm">{exp}</li>
            ))}
          </ul>
          {data.fields.workExperience.length > 3 && (
            <span className="text-sm text-gray-500">
              +{data.fields.workExperience.length - 3} more entries
            </span>
          )}
        </div>
      )}

      {/* Full Text Toggle */}
      <div className="flex flex-col gap-2 border-t pt-4">
        <button
          onClick={() => setShowFullText(!showFullText)}
          className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm text-left"
        >
          {showFullText ? '▼ Hide Full Text' : '▶ Show Full Text'}
        </button>
        {showFullText && (
          <pre className="p-4 bg-white rounded border text-xs overflow-auto max-h-96">
            {data.text}
          </pre>
        )}
      </div>
    </div>
  );
}
