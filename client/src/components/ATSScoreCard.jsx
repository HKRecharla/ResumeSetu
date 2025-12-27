import { useState, useEffect } from 'react';
import { useResume } from '../context/ResumeContext';
import { calculateATSScore } from '../services/atsScoreCalculator';
import { CheckCircle, AlertCircle, AlertTriangle, Info, ChevronDown, ChevronUp } from 'lucide-react';

function ATSScoreCard() {
  const { finalResumeData } = useResume();
  const [scoreData, setScoreData] = useState(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (finalResumeData) {
      const result = calculateATSScore(finalResumeData);
      setScoreData(result);
    }
  }, [finalResumeData]);

  if (!scoreData) return null;

  const { score, grade, issues, suggestions, breakdown } = scoreData;

  const getScoreColor = () => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-500';
    return 'text-red-500';
  };

  const getProgressColor = () => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    if (score >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getScoreMessage = () => {
    if (score >= 90) return "Excellent! Your resume is very ATS-friendly.";
    if (score >= 75) return "Good! Minor improvements could boost your score.";
    if (score >= 60) return "Fair. Some optimizations needed for better ATS compatibility.";
    if (score >= 40) return "Needs work. Several issues may prevent ATS parsing.";
    return "Poor. Major improvements required to pass ATS systems.";
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-semibold text-gray-900">ATS Compatibility</h3>
            <p className="text-xs text-gray-500">Applicant Tracking System score</p>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${getScoreColor()}`}>
              {score}
            </div>
            <div className={`text-xs font-medium ${getScoreColor()}`}>
              {grade.label}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-2 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full ${getProgressColor()} transition-all duration-500`}
            style={{ width: `${score}%` }}
          />
        </div>

        <p className="text-sm text-gray-600">
          {getScoreMessage()}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 divide-x border-b">
        {[
          {
            label: 'Issues',
            value: issues.filter(i => i.type === 'error').length,
            color: 'text-red-600',
            bgColor: 'bg-red-50'
          },
          {
            label: 'Warnings',
            value: issues.filter(i => i.type === 'warning').length + suggestions.filter(s => s.type === 'warning').length,
            color: 'text-yellow-600',
            bgColor: 'bg-yellow-50'
          },
          {
            label: 'Tips',
            value: suggestions.filter(s => s.type === 'tip').length,
            color: 'text-blue-600',
            bgColor: 'bg-blue-50'
          }
        ].map((stat, i) => (
          <div key={i} className={`p-3 text-center ${stat.value > 0 ? stat.bgColor : ''}`}>
            <div className={`text-lg font-semibold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-gray-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Expandable Details */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-3 flex items-center justify-between text-sm text-gray-600 hover:bg-gray-50 transition-colors"
      >
        <span>View Detailed Analysis</span>
        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {expanded && (
        <div className="p-4 border-t space-y-4 bg-gray-50">
          {/* Score Breakdown */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Score Breakdown</h4>
            <div className="space-y-2">
              {Object.entries(breakdown).map(([key, value]) => {
                const maxPoints = {
                  contactInfo: 15,
                  sectionOrder: 10,
                  keywords: 25,
                  formatting: 15,
                  bulletPoints: 10,
                  length: 10,
                  quality: 10
                }[key] || 10;

                const percentage = (value / maxPoints) * 100;

                return (
                  <div key={key} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 capitalize flex-1">
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </span>
                    <div className="flex items-center gap-2 flex-1">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${percentage >= 80 ? 'bg-green-500' : percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="font-medium text-xs w-12 text-right">{value}/{maxPoints}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Critical Issues */}
          {issues.filter(i => i.type === 'error').length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-red-700 mb-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                Critical Issues ({issues.filter(i => i.type === 'error').length})
              </h4>
              <div className="space-y-2">
                {issues.filter(i => i.type === 'error').map((issue, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm bg-red-50 p-2 rounded">
                    <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-red-700">{issue.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Warnings */}
          {(issues.filter(i => i.type === 'warning').length > 0 || suggestions.filter(s => s.type === 'warning').length > 0) && (
            <div>
              <h4 className="text-sm font-medium text-yellow-700 mb-2 flex items-center gap-1">
                <AlertTriangle className="w-4 h-4" />
                Warnings
              </h4>
              <div className="space-y-2">
                {[...issues.filter(i => i.type === 'warning'), ...suggestions.filter(s => s.type === 'warning')].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm bg-yellow-50 p-2 rounded">
                    <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span className="text-yellow-700">{item.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Suggestions */}
          {suggestions.filter(s => s.type === 'tip').length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-blue-700 mb-2 flex items-center gap-1">
                <Info className="w-4 h-4" />
                Optimization Tips
              </h4>
              <div className="space-y-2">
                {suggestions.filter(s => s.type === 'tip').map((suggestion, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm bg-blue-50 p-2 rounded">
                    <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-blue-700">{suggestion.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ATS Best Practices */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-3 border border-blue-200">
            <h4 className="text-sm font-medium text-blue-800 mb-2 flex items-center gap-1">
              💡 ATS Best Practices
            </h4>
            <ul className="text-xs text-blue-700 space-y-1">
              <li>• Use standard section headings: Contact, Summary, Experience, Education, Skills</li>
              <li>• Avoid images, tables, and complex formatting that ATS can't parse</li>
              <li>• Include keywords from job descriptions naturally in your content</li>
              <li>• Use action verbs: Managed, Developed, Implemented, Achieved</li>
              <li>• Quantify achievements with numbers and percentages</li>
              <li>• Keep formatting simple with standard fonts and bullet points</li>
            </ul>
          </div>

          {/* Score Explanation */}
          <div className="text-xs text-gray-500 bg-gray-100 p-3 rounded">
            <strong>Score Calculation:</strong> Contact Info (15pts) + Section Order (10pts) +
            Keywords (25pts) + Formatting (15pts) + Content Quality (25pts) + Length (10pts)
          </div>
        </div>
      )}
    </div>
  );
}

export default ATSScoreCard;