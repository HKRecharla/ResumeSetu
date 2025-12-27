import { useState } from 'react';
import { matchKeywords, extractJobKeywords, suggestSkillsFromJob } from '../services/atsKeywordMatcher';
import { useResume } from '../context/ResumeContext';
import { Search, Target, TrendingUp, AlertCircle } from 'lucide-react';

function ATSKeywordAnalyzer() {
  const { finalResumeData } = useResume();
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = () => {
    if (!jobDescription.trim() || !finalResumeData) return;

    setLoading(true);

    try {
      const jobKeywords = extractJobKeywords(jobDescription);
      const matchResult = matchKeywords(finalResumeData, jobKeywords);
      const skillSuggestions = suggestSkillsFromJob(
        jobDescription,
        [...(finalResumeData.skills?.technical || []), ...(finalResumeData.skills?.soft || [])]
      );

      setAnalysis({
        ...matchResult,
        skillSuggestions,
        totalKeywords: jobKeywords.length
      });
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center gap-3 mb-4">
        <Search className="w-5 h-5 text-blue-600" />
        <h3 className="font-semibold text-gray-900">Job Match Analyzer</h3>
      </div>

      <div className="space-y-4">
        {/* Job Description Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Paste Job Description
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here to see how well your resume matches..."
            rows={6}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        </div>

        {/* Analyze Button */}
        <button
          onClick={handleAnalyze}
          disabled={!jobDescription.trim() || !finalResumeData || loading}
          className={`
            w-full py-2 px-4 rounded-lg font-medium transition-colors
            ${jobDescription.trim() && finalResumeData && !loading
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }
          `}
        >
          {loading ? 'Analyzing...' : 'Analyze Match'}
        </button>

        {/* Analysis Results */}
        {analysis && (
          <div className="space-y-4 mt-6 pt-4 border-t">
            {/* Match Score */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">Keyword Match Score</h4>
                <div className={`text-2xl font-bold ${
                  analysis.matchPercentage >= 70 ? 'text-green-600' :
                  analysis.matchPercentage >= 50 ? 'text-yellow-600' : 'text-red-500'
                }`}>
                  {analysis.matchPercentage}%
                </div>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    analysis.matchPercentage >= 70 ? 'bg-green-500' :
                    analysis.matchPercentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${analysis.matchPercentage}%` }}
                />
              </div>

              <p className="text-sm text-gray-600 mt-2">
                Matched {analysis.matched.length} of {analysis.totalKeywords} keywords
              </p>
            </div>

            {/* Matched Keywords */}
            {analysis.matched.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-1">
                  <Target className="w-4 h-4 text-green-600" />
                  Matched Keywords ({analysis.matched.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.matched.map((keyword, index) => (
                    <span
                      key={index}
                      className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Missing Keywords */}
            {analysis.missing.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4 text-red-500" />
                  Missing Keywords ({analysis.missing.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.missing.slice(0, 10).map((keyword, index) => (
                    <span
                      key={index}
                      className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
                {analysis.missing.length > 10 && (
                  <p className="text-xs text-gray-500 mt-2">
                    +{analysis.missing.length - 10} more keywords missing
                  </p>
                )}
              </div>
            )}

            {/* Skill Suggestions */}
            {analysis.skillSuggestions.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  Suggested Skills to Add
                </h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.skillSuggestions.map((skillId, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs"
                    >
                      {skillId.replace(/_/g, ' ')}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Improvement Tips */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <h4 className="text-sm font-medium text-yellow-800 mb-2">💡 Improvement Tips</h4>
              <ul className="text-xs text-yellow-700 space-y-1">
                <li>• Add missing keywords naturally in your experience descriptions</li>
                <li>• Include relevant skills in your skills section</li>
                <li>• Use similar language and terminology as the job posting</li>
                <li>• Quantify achievements with numbers and percentages</li>
                {analysis.matchPercentage < 50 && (
                  <li>• Consider tailoring your resume more specifically to this job</li>
                )}
              </ul>
            </div>

            {/* Match Quality */}
            <div className="text-center text-sm text-gray-500">
              {analysis.matchPercentage >= 70 ? (
                <span className="text-green-600">✅ Excellent match! Your resume aligns well with this job.</span>
              ) : analysis.matchPercentage >= 50 ? (
                <span className="text-yellow-600">⚠️ Good match. Adding missing keywords could improve your chances.</span>
              ) : (
                <span className="text-red-500">❌ Low match. Consider significant customization for this job.</span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ATSKeywordAnalyzer;