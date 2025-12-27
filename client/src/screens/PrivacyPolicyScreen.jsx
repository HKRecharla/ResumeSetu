import { ArrowLeft, Shield, Eye, Lock, Database, Users, Globe } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function PrivacyPolicyScreen() {
  const navigate = useNavigate()

  const sections = [
    {
      id: 'information-collection',
      title: 'Information We Collect',
      icon: Database,
      content: [
        {
          subtitle: 'Personal Information',
          details: 'We collect personal information you provide when creating resumes, including your name, contact details, work history, education, and skills.'
        },
        {
          subtitle: 'Technical Information',
          details: 'We automatically collect certain technical information, including IP address, browser type, device information, and usage statistics to improve our services.'
        },
        {
          subtitle: 'Resume Content',
          details: 'All resume content you create, including text, formatting preferences, and template selections are stored securely to enable our services.'
        }
      ]
    },
    {
      id: 'information-usage',
      title: 'How We Use Your Information',
      icon: Eye,
      content: [
        {
          subtitle: 'Service Provision',
          details: 'We use your information to provide resume building, editing, analysis, and download services as requested by you.'
        },
        {
          subtitle: 'Service Improvement',
          details: 'We analyze usage patterns and feedback to improve our platform, develop new features, and enhance user experience.'
        },
        {
          subtitle: 'Communication',
          details: 'We may send service-related communications, updates about your account, and promotional materials (which you can opt out of).'
        },
        {
          subtitle: 'Legal Compliance',
          details: 'We process information as necessary to comply with legal obligations and protect our rights and interests.'
        }
      ]
    },
    {
      id: 'information-sharing',
      title: 'Information Sharing',
      icon: Users,
      content: [
        {
          subtitle: 'No Sale of Personal Data',
          details: 'We do not sell, trade, or otherwise transfer your personal information to third parties for commercial purposes.'
        },
        {
          subtitle: 'Service Providers',
          details: 'We may share information with trusted service providers who assist in operating our platform, conducting business, or serving users.'
        },
        {
          subtitle: 'Legal Requirements',
          details: 'We may disclose information when required by law, court order, or to protect our rights and the safety of our users.'
        }
      ]
    },
    {
      id: 'data-security',
      title: 'Data Security',
      icon: Lock,
      content: [
        {
          subtitle: 'Security Measures',
          details: 'We implement industry-standard security measures including encryption, secure servers, and access controls to protect your information.'
        },
        {
          subtitle: 'Data Retention',
          details: 'We retain your information for as long as necessary to provide services and comply with legal obligations. You can request deletion at any time.'
        },
        {
          subtitle: 'Incident Response',
          details: 'In the event of a data breach, we will notify affected users and relevant authorities within 72 hours as required by law.'
        }
      ]
    },
    {
      id: 'user-rights',
      title: 'Your Rights',
      icon: Shield,
      content: [
        {
          subtitle: 'Access and Portability',
          details: 'You can access, download, and export your personal information and resume data at any time through your account settings.'
        },
        {
          subtitle: 'Correction and Updates',
          details: 'You can modify or update your personal information and resume content directly through our platform.'
        },
        {
          subtitle: 'Deletion Rights',
          details: 'You can request deletion of your account and all associated data by contacting our support team or using account deletion features.'
        },
        {
          subtitle: 'Marketing Opt-out',
          details: 'You can unsubscribe from promotional emails at any time using the unsubscribe link or contacting support.'
        }
      ]
    },
    {
      id: 'international-users',
      title: 'International Users',
      icon: Globe,
      content: [
        {
          subtitle: 'Cross-Border Transfers',
          details: 'Your information may be transferred and processed in countries outside India. We ensure adequate safeguards for such transfers.'
        },
        {
          subtitle: 'Regional Compliance',
          details: 'We comply with applicable data protection laws including GDPR for EU users and CCPA for California residents.'
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>

          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Your privacy is important to us. Learn how we collect, use, and protect your information.
            </p>
            <p className="text-blue-200 mt-4">
              Last updated: {new Date().toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <div className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              ResumeSetu, a product of <strong>YantriIntelli</strong>, is committed to protecting
              and respecting your privacy. This Privacy Policy explains how we collect, use,
              process, and disclose your information when you use our resume building services.
            </p>
            <p className="text-gray-600">
              By using ResumeSetu, you agree to the collection and use of information in accordance
              with this policy. If you do not agree with our policies and practices, please do not use our services.
            </p>
          </div>
        </div>
      </div>

      {/* Privacy Sections */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="space-y-8">
            {sections.map((section, index) => {
              const Icon = section.icon
              return (
                <div key={section.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        {section.title}
                      </h2>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {section.content.map((item, itemIndex) => (
                      <div key={itemIndex}>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {item.subtitle}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {item.details}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Questions About This Policy?</h2>
          <div className="bg-blue-50 rounded-2xl p-8">
            <p className="text-lg text-gray-700 mb-6">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>

            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Email Us</h4>
                <p className="text-gray-600">
                  <a href="mailto:privacy@resumesetu.com" className="text-blue-600 hover:text-blue-700">
                    privacy@resumesetu.com
                  </a>
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">General Support</h4>
                <p className="text-gray-600">
                  <a href="mailto:info@yantriintelli.com" className="text-blue-600 hover:text-blue-700">
                    info@yantriintelli.com
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-blue-200">
              <p className="text-sm text-gray-500">
                ResumeSetu is operated by{' '}
                <a href="https://www.yantriintelli.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">
                  YantriIntelli
                </a>
                {' '}• Bengaluru, Karnataka, India
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Policy Updates */}
      <div className="bg-gray-100 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Policy Updates</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any changes by
              posting the new Privacy Policy on this page and updating the "last updated" date.
              You are advised to review this Privacy Policy periodically for any changes.
              Changes to this Privacy Policy are effective when they are posted on this page.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicyScreen