import { useState, useEffect } from 'react'
import { getAnalyticsSummary, exportAnalyticsData } from '../services/analytics'
import { BarChart, TrendingUp, Eye, Download, Users, FileText, Calendar, Activity } from 'lucide-react'

function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadAnalytics = () => {
      try {
        const data = getAnalyticsSummary()
        setAnalytics(data)
      } catch (error) {
        console.error('Failed to load analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    loadAnalytics()

    // Refresh every 30 seconds
    const interval = setInterval(loadAnalytics, 30000)
    return () => clearInterval(interval)
  }, [])

  const handleExportData = () => {
    const data = exportAnalyticsData()
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json'
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `resumesetu-analytics-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg border p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-3 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="bg-white rounded-lg border p-6 text-center">
        <Activity className="w-8 h-8 text-gray-400 mx-auto mb-2" />
        <p className="text-gray-600">No analytics data available</p>
      </div>
    )
  }

  const topPages = Object.entries(analytics.pageViewCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)

  return (
    <div className="bg-white rounded-lg border">
      {/* Header */}
      <div className="border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BarChart className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Analytics Dashboard</h3>
        </div>
        <button
          onClick={handleExportData}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          Export Data
        </button>
      </div>

      <div className="p-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-2">
              <Eye className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{analytics.totalPageViews}</div>
            <div className="text-sm text-gray-600">Total Views</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mx-auto mb-2">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{analytics.uniquePages}</div>
            <div className="text-sm text-gray-600">Unique Pages</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-2">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{analytics.sessionCount}</div>
            <div className="text-sm text-gray-600">Sessions</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mx-auto mb-2">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{analytics.totalFeatureUsage}</div>
            <div className="text-sm text-gray-600">Interactions</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Top Pages */}
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-3">Top Pages</h4>
            <div className="space-y-2">
              {topPages.map(([page, views], index) => (
                <div key={page} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-700 truncate flex-1">
                    {page === '/' ? 'Home' : page}
                  </span>
                  <span className="text-sm font-medium text-gray-900">{views}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Templates */}
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-3">Popular Templates</h4>
            <div className="space-y-2">
              {analytics.popularTemplates.slice(0, 5).map((template, index) => (
                <div key={template.templateId} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-700 truncate flex-1">
                    {template.templateId}
                  </span>
                  <span className="text-sm font-medium text-gray-900">{template.views}</span>
                </div>
              ))}
              {analytics.popularTemplates.length === 0 && (
                <p className="text-sm text-gray-500 italic">No template views yet</p>
              )}
            </div>
          </div>
        </div>

        {/* Recent Activity Summary */}
        <div className="mt-6 pt-6 border-t">
          <h4 className="text-md font-medium text-gray-900 mb-3">Quick Stats</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Downloads:</span>
              <span className="ml-1 font-medium">
                {analytics.featureUsageCounts['download_initiate'] || 0}
              </span>
            </div>
            <div>
              <span className="text-gray-600">Template Selections:</span>
              <span className="ml-1 font-medium">
                {analytics.featureUsageCounts['template_select'] || 0}
              </span>
            </div>
            <div>
              <span className="text-gray-600">Form Submissions:</span>
              <span className="ml-1 font-medium">
                {analytics.featureUsageCounts['form_submit'] || 0}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 text-xs text-gray-500 flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          <span>Last updated: {new Date().toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsDashboard