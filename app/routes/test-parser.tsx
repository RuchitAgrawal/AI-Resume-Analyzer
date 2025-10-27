import type { Route } from "./+types/test-parser";
import Navbar from "~/components/Navbar";
import ResumeParserDemo from "~/components/ResumeParserDemo";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resume Parser Test" },
    { name: "description", content: "Test the resume parsing functionality" },
  ];
}

/**
 * Test page for the resume parser
 * Navigate to /test-parser to try it out
 */
export default function TestParser() {
  return (
    <main>
      <Navbar />
      
      <section className="main-section">
        <div className="page-heading py-16">
          <h1>Resume Parser Test</h1>
          <h2>Upload a resume to see the parsing in action</h2>
        </div>

        <div className="w-full max-w-4xl">
          <ResumeParserDemo />
        </div>

        {/* Instructions */}
        <div className="mt-12 p-6 bg-white rounded-2xl shadow-lg max-w-4xl">
          <h3 className="text-xl font-bold text-gray-800 mb-4">How to Use</h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Click "Choose File" and select a PDF or DOCX resume</li>
            <li>Click "Parse Resume" to extract the data</li>
            <li>View the extracted fields including name, email, skills, education, and work experience</li>
            <li>Toggle "Show Full Text" to see the complete extracted text</li>
          </ol>

          <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
            <h4 className="font-semibold text-emerald-800 mb-2">Supported Formats:</h4>
            <ul className="list-disc list-inside text-emerald-700 space-y-1">
              <li>PDF files (.pdf)</li>
              <li>Word documents (.docx, .doc)</li>
              <li>Maximum file size: 10MB</li>
            </ul>
          </div>

          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">API Endpoint:</h4>
            <code className="text-blue-700 text-sm">POST /api/parse-resume</code>
            <p className="text-blue-600 text-sm mt-2">
              See RESUME_PARSER_README.md for full API documentation
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
