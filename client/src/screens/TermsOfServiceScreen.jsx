import { ArrowLeft, FileText, Shield, AlertTriangle, CreditCard, Users, Scale } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function TermsOfServiceScreen() {
  const navigate = useNavigate()

  const sections = [
    {
      id: 'acceptance',
      title: 'Acceptance of Terms',
      icon: FileText,
      content: [
        {
          subtitle: 'Agreement to Terms',
          details: 'By accessing or using ResumeSetu, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using our services.'
        },
        {
          subtitle: 'Eligibility',
          details: 'You must be at least 16 years old to use our services. If you are under 18, you confirm that you have parental consent to use ResumeSetu.'
        }
      ]
    },
    {
      id: 'service-description',
      title: 'Service Description',
      icon: Shield,
      content: [
        {
          subtitle: 'Resume Building Services',
          details: 'ResumeSetu provides online tools for creating, editing, formatting, and downloading professional resumes. We offer both free and premium features.'
        },
        {
          subtitle: 'Service Availability',
          details: 'We strive to provide continuous service availability but do not guarantee uninterrupted access. Services may be temporarily unavailable for maintenance or technical issues.'
        },
        {
          subtitle: 'Feature Changes',
          details: 'We reserve the right to modify, suspend, or discontinue any aspect of our services at any time with or without notice.'
        }
      ]
    },
    {
      id: 'user-responsibilities',
      title: 'User Responsibilities',
      icon: Users,
      content: [
        {
          subtitle: 'Account Security',
          details: 'You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.'
        },
        {
          subtitle: 'Accurate Information',
          details: 'You agree to provide accurate, current, and complete information in your resume and account registration.'
        },
        {
          subtitle: 'Prohibited Uses',
          details: 'You may not use our services for illegal activities, to violate others\' rights, to distribute malware, or to interfere with our services.'
        },
        {
          subtitle: 'Content Responsibility',
          details: 'You are solely responsible for the content you create and share through ResumeSetu. Ensure your resume content is truthful and does not violate any laws or third-party rights.'
        }
      ]
    },
    {
      id: 'payment-terms',
      title: 'Payment and Subscription Terms',
      icon: CreditCard,
      content: [
        {
          subtitle: 'Premium Features',
          details: 'Certain features require payment. Premium subscriptions provide access to additional templates, unlimited downloads, and priority support.'
        },
        {
          subtitle: 'Payment Processing',
          details: 'Payments are processed securely through Razorpay. By making a payment, you agree to their terms and conditions.'
        },
        {
          subtitle: 'Refund Policy',
          details: 'Due to the digital nature of our services, refunds are generally not available. However, we may consider refund requests on a case-by-case basis for technical issues.'
        },
        {
          subtitle: 'Auto-Renewal',
          details: 'Subscription services may automatically renew unless cancelled before the renewal date. You can manage your subscription through your account settings.'
        }
      ]
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual Property',
      icon: Scale,
      content: [
        {
          subtitle: 'Our Content',
          details: 'All content, features, and functionality of ResumeSetu, including templates, designs, and software, are owned by YantriIntelli and protected by intellectual property laws.'
        },
        {
          subtitle: 'User Content',
          details: 'You retain ownership of the content you create. By using our services, you grant us a limited license to process, store, and deliver your content to provide our services.'
        },
        {
          subtitle: 'Template Usage',
          details: 'Our resume templates are licensed for personal and professional use in creating your resumes. You may not redistribute or resell our templates.'
        }
      ]
    },
    {
      id: 'limitations',
      title: 'Limitations and Disclaimers',
      icon: AlertTriangle,
      content: [
        {
          subtitle: 'Service Limitations',
          details: 'Our services are provided "as is" without warranties of any kind. We do not guarantee that our services will meet your specific requirements or be error-free.'
        },
        {
          subtitle: 'Employment Outcomes',
          details: 'While we strive to help you create effective resumes, we cannot guarantee job interviews, employment opportunities, or career outcomes.'
        },
        {
          subtitle: 'Liability Limitations',
          details: 'To the maximum extent permitted by law, YantriIntelli shall not be liable for any indirect, incidental, special, consequential, or punitive damages.'
        },
        {
          subtitle: 'Third-Party Services',
          details: 'Our platform may integrate with third-party services. We are not responsible for the availability, accuracy, or content of these external services.'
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
              Terms of Service
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Please read these terms carefully before using ResumeSetu services.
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
              Welcome to ResumeSetu, a product of <strong>YantriIntelli</strong>. These Terms of Service ("Terms") govern your use of our resume building platform and services. By using ResumeSetu, you enter into a legally binding agreement with YantriIntelli.
            </p>
            <p className="text-gray-600">
              These Terms apply to all visitors, users, and others who access or use our services. Please read these Terms carefully and contact us if you have any questions.
            </p>
          </div>
        </div>
      </div>

      {/* Terms Sections */}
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

      {/* Termination and Modifications */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-red-50 rounded-xl p-6 border border-red-200">
              <h3 className="text-xl font-semibold text-red-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Account Termination
              </h3>
              <div className="space-y-3 text-sm text-red-800">
                <p>We may suspend or terminate your access to ResumeSetu if you:</p>
                <ul className="list-disc list-inside space-y-1 pl-4">
                  <li>Violate these Terms of Service</li>
                  <li>Engage in fraudulent or illegal activities</li>
                  <li>Abuse our services or systems</li>
                  <li>Fail to pay for premium services</li>
                </ul>
                <p className="mt-3">You may terminate your account at any time through your account settings or by contacting support.</p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <h3 className="text-xl font-semibold text-blue-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Terms Modifications
              </h3>
              <div className="space-y-3 text-sm text-blue-800">
                <p>We reserve the right to modify these Terms at any time. When we make changes, we will:</p>
                <ul className="list-disc list-inside space-y-1 pl-4">
                  <li>Update the "last updated" date</li>
                  <li>Notify active users via email or platform notifications</li>
                  <li>Post the updated Terms on our website</li>
                </ul>
                <p className="mt-3">Continued use of ResumeSetu after changes indicates your acceptance of the updated Terms.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Governing Law and Contact */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Governing Law */}
            <div className="bg-white rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Governing Law</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                These Terms are governed by and construed in accordance with the laws of India.
                Any disputes arising from these Terms or your use of ResumeSetu shall be subject
                to the exclusive jurisdiction of the courts in Bengaluru, Karnataka, India.
              </p>
              <p className="text-gray-600 text-sm">
                If any provision of these Terms is found to be unenforceable, the remaining
                provisions will continue to be valid and enforceable.
              </p>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Questions About These Terms?</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <div>
                  <p className="font-medium text-gray-900">Email Support</p>
                  <a href="mailto:info@yantriintelli.com" className="text-blue-600 hover:text-blue-700">
                    info@yantriintelli.com
                  </a>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Legal Inquiries</p>
                  <a href="mailto:legal@resumesetu.com" className="text-blue-600 hover:text-blue-700">
                    legal@resumesetu.com
                  </a>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Phone</p>
                  <a href="tel:+918123456789" className="text-blue-600 hover:text-blue-700">
                    +91 8123456789
                  </a>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  ResumeSetu is operated by{' '}
                  <a href="https://www.yantriintelli.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">
                    YantriIntelli
                  </a>
                  <br />Bengaluru, Karnataka, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Acknowledgment */}
      <div className="bg-blue-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">Thank You for Using ResumeSetu</h3>
          <p className="text-blue-100 text-lg leading-relaxed">
            By using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
          </p>
          <button
            onClick={() => navigate('/')}
            className="mt-6 bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Return to ResumeSetu
          </button>
        </div>
      </div>
    </div>
  )
}

export default TermsOfServiceScreen