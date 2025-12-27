import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useResume } from '../context/ResumeContext'
import { useUser } from '../context/UserContext'
import usePremiumStatus from '../hooks/usePremiumStatus'
import useAnalytics from '../hooks/useAnalytics'
import {
  getAllTemplates,
  getTemplatesByCategory,
  getTemplatesByIndustry,
  getFreeTemplates,
  getPremiumTemplates,
  getATSFriendlyTemplates,
  searchTemplates,
  canAccessTemplate,
  getTemplateCategoriesWithCounts,
  getIndustryTypesWithCounts,
  TEMPLATE_CATEGORIES,
  INDUSTRY_TYPES
} from '../services/templateManager'
import {
  loadPreviewFromCache,
  generateTemplatePreview,
  SAMPLE_RESUME_DATA
} from '../services/templatePreviewGenerator'
import {
  Check,
  Crown,
  Search,
  Filter,
  Star,
  Eye,
  Lock,
  Shield,
  Zap,
  Grid,
  List,
  X
} from 'lucide-react'

function EnhancedTemplateSelector({ className = '' }) {
  const navigate = useNavigate()
  const { selectedTemplate, setSelectedTemplate } = useResume()
  const { isPremium: isPremiumUser } = useUser()
  const { isPremium: isPremiumNew } = usePremiumStatus()
  const { trackTemplateSelect, trackTemplate } = useAnalytics()

  // State for filtering and search
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedIndustry, setSelectedIndustry] = useState('all')
  const [showPremiumOnly, setShowPremiumOnly] = useState(false)
  const [showATSFriendly, setShowATSFriendly] = useState(false)
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'
  const [showFilters, setShowFilters] = useState(false)
  const [previewImages, setPreviewImages] = useState({})
  const [selectedPreview, setSelectedPreview] = useState(null)

  const isPremium = isPremiumUser || isPremiumNew

  // Get filtered templates
  const filteredTemplates = useMemo(() => {
    let templates = getAllTemplates()

    // Apply search filter
    if (searchQuery.trim()) {
      templates = searchTemplates(searchQuery)
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      templates = templates.filter(template =>
        getTemplatesByCategory(selectedCategory).some(t => t.id === template.id)
      )
    }

    // Apply industry filter
    if (selectedIndustry !== 'all') {
      templates = templates.filter(template =>
        getTemplatesByIndustry(selectedIndustry).some(t => t.id === template.id)
      )
    }

    // Apply premium filter
    if (showPremiumOnly) {
      templates = getPremiumTemplates().filter(template =>
        templates.some(t => t.id === template.id)
      )
    }

    // Apply ATS filter
    if (showATSFriendly) {
      templates = getATSFriendlyTemplates().filter(template =>
        templates.some(t => t.id === template.id)
      )
    }

    return templates
  }, [searchQuery, selectedCategory, selectedIndustry, showPremiumOnly, showATSFriendly])

  // Load cached previews on mount
  useEffect(() => {
    const loadCachedPreviews = () => {
      const cached = {}
      getAllTemplates().forEach(template => {
        const cachedPreview = loadPreviewFromCache(template.id)
        if (cachedPreview) {
          cached[template.id] = cachedPreview
        }
      })
      setPreviewImages(cached)
    }

    loadCachedPreviews()
  }, [])

  // Generate preview for template if not cached
  const generatePreviewIfNeeded = async (template) => {
    if (previewImages[template.id]) return

    try {
      const preview = await generateTemplatePreview(template, SAMPLE_RESUME_DATA)
      setPreviewImages(prev => ({
        ...prev,
        [template.id]: preview
      }))
    } catch (error) {
      console.warn(`Failed to generate preview for ${template.name}:`, error)
    }
  }

  const handleTemplateSelect = (templateId) => {
    const template = getAllTemplates().find(t => t.id === templateId)

    // Track template selection
    trackTemplateSelect(templateId, template?.name)

    // Allow all templates to be selected for now
    // Premium restrictions moved to download logic
    setSelectedTemplate(templateId)
    generatePreviewIfNeeded(template)
  }

  const handlePreviewClick = (template) => {
    // Track template preview
    trackTemplate(template.id, 'preview')

    setSelectedPreview(template)
    generatePreviewIfNeeded(template)
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('all')
    setSelectedIndustry('all')
    setShowPremiumOnly(false)
    setShowATSFriendly(false)
  }

  const categories = getTemplateCategoriesWithCounts()
  const industries = getIndustryTypesWithCounts()

  return (
    <div className={className}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Choose Template</h3>
          <p className="text-sm text-gray-600 mt-1">
            {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''} available
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
          >
            {viewMode === 'grid' ? <List className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
          >
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Expandable Filters */}
        {showFilters && (
          <div className="bg-gray-50 rounded-lg p-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Category Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Categories</option>
                  {Object.entries(categories).map(([key, category]) => (
                    <option key={key} value={key}>
                      {category.name} ({category.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Industry Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Industry
                </label>
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Industries</option>
                  {Object.entries(industries).map(([key, industry]) => (
                    <option key={key} value={key}>
                      {industry.name} ({industry.count})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setShowPremiumOnly(!showPremiumOnly)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  showPremiumOnly
                    ? 'bg-yellow-100 text-yellow-800 border border-yellow-300'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Crown className="w-3 h-3 inline mr-1" />
                Premium Only
              </button>

              <button
                onClick={() => setShowATSFriendly(!showATSFriendly)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  showATSFriendly
                    ? 'bg-green-100 text-green-800 border border-green-300'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Shield className="w-3 h-3 inline mr-1" />
                ATS Friendly
              </button>

              {(searchQuery || selectedCategory !== 'all' || selectedIndustry !== 'all' ||
                showPremiumOnly || showATSFriendly) && (
                <button
                  onClick={clearFilters}
                  className="px-3 py-1 rounded-full text-sm bg-red-100 text-red-800 hover:bg-red-200"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Templates Grid/List */}
      <div className={`
        ${viewMode === 'grid'
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
          : 'space-y-3'
        }
      `}>
        {filteredTemplates.map((template) => {
          const isSelected = selectedTemplate === template.id
          const hasAccess = true // Allow all templates to be accessed

          return viewMode === 'grid' ? (
            // Grid View Card
            <div
              key={template.id}
              className={`
                relative group cursor-pointer rounded-xl border-2 transition-all duration-200 overflow-hidden
                ${isSelected
                  ? 'border-blue-500 shadow-lg'
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                }
                ${!hasAccess ? 'opacity-60' : ''}
              `}
              onClick={() => handleTemplateSelect(template.id)}
            >
              {/* Preview Image */}
              <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden">
                {previewImages[template.id] ? (
                  <img
                    src={previewImages[template.id]}
                    alt={`${template.name} preview`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <Eye className="w-8 h-8" />
                  </div>
                )}

                {/* Overlay Icons */}
                <div className="absolute top-2 right-2 flex gap-1">
                  {template.isPremium && (
                    <div className="bg-yellow-500 text-white p-1 rounded">
                      <Crown className="w-3 h-3" />
                    </div>
                  )}

                  {template.atsScore >= 80 && (
                    <div className="bg-green-500 text-white p-1 rounded">
                      <Shield className="w-3 h-3" />
                    </div>
                  )}
                </div>

                {/* Access Lock */}
                {!hasAccess && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <Lock className="w-8 h-8 text-white" />
                  </div>
                )}

                {/* Preview Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handlePreviewClick(template)
                  }}
                  className="absolute bottom-2 right-2 bg-white bg-opacity-90 hover:bg-opacity-100 p-2 rounded-full shadow-md transition-opacity opacity-0 group-hover:opacity-100"
                >
                  <Eye className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              {/* Template Info */}
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                      {template.name}
                      {isSelected && (
                        <Check className="w-4 h-4 text-blue-500" />
                      )}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                      {template.description}
                    </p>
                  </div>
                </div>

                {/* Template Features */}
                <div className="mt-3 flex flex-wrap gap-1">
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    ATS: {template.atsScore}%
                  </span>
                  {template.features.slice(0, 2).map((feature, index) => (
                    <span key={index} className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            // List View Row
            <div
              key={template.id}
              className={`
                flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-200
                ${isSelected
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }
                ${!hasAccess ? 'opacity-60' : ''}
              `}
              onClick={() => handleTemplateSelect(template.id)}
            >
              {/* Mini Preview */}
              <div className="w-12 h-16 bg-gray-100 rounded mr-4 flex-shrink-0 overflow-hidden">
                {previewImages[template.id] ? (
                  <img
                    src={previewImages[template.id]}
                    alt={`${template.name} preview`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Eye className="w-4 h-4 text-gray-400" />
                  </div>
                )}
              </div>

              {/* Template Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-gray-900">{template.name}</h4>

                  {template.isPremium && <Crown className="w-4 h-4 text-yellow-500" />}
                  {template.atsScore >= 80 && <Shield className="w-4 h-4 text-green-500" />}
                  {isSelected && <Check className="w-4 h-4 text-blue-500" />}
                  {!hasAccess && <Lock className="w-4 h-4 text-gray-400" />}
                </div>
                <p className="text-sm text-gray-600">{template.description}</p>

                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    ATS: {template.atsScore}%
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {template.category}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handlePreviewClick(template)
                  }}
                  className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Empty State */}
      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No templates found</h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your filters or search terms to find templates.
          </p>
          <button
            onClick={clearFilters}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Preview Modal */}
      {selectedPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl max-h-full overflow-auto">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold">{selectedPreview.name}</h3>
              <button
                onClick={() => setSelectedPreview(null)}
                className="p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4">
              {previewImages[selectedPreview.id] ? (
                <img
                  src={previewImages[selectedPreview.id]}
                  alt={`${selectedPreview.name} preview`}
                  className="w-full max-w-2xl mx-auto"
                />
              ) : (
                <div className="w-full h-96 bg-gray-100 flex items-center justify-center">
                  <div className="text-center">
                    <Eye className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Loading preview...</p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t bg-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{selectedPreview.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      ATS Score: {selectedPreview.atsScore}%
                    </span>
                    {selectedPreview.isPremium && (
                      <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                        <Crown className="w-3 h-3 inline mr-1" />
                        Premium
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => {
                    handleTemplateSelect(selectedPreview.id)
                    setSelectedPreview(null)
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  disabled={false}
                >
                  Select Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default EnhancedTemplateSelector