import { ArrowLeft, Target, Users, Award, TrendingUp, ExternalLink } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

function AboutScreen() {
  const navigate = useNavigate()

  const stats = [
    { number: '50,000+', label: 'Resumes Created', icon: TrendingUp },
    { number: '95%', label: 'ATS Compatibility', icon: Award },
    { number: '24/7', label: 'Support Available', icon: Users },
    { number: '15+', label: 'Professional Templates', icon: Target }
  ]

  const features = [
    {
      title: 'AI-Powered Resume Builder',
      description: 'Our intelligent system helps you craft the perfect resume with AI-driven suggestions and optimization.'
    },
    {
      title: 'ATS Optimization',
      description: 'Every resume is optimized for Applicant Tracking Systems to ensure maximum visibility to recruiters.'
    },
    {
      title: 'Multi-Format Support',
      description: 'Export your resume in multiple formats including PDF, Word, and plain text for different requirements.'
    },
    {
      title: 'Industry-Specific Templates',
      description: 'Choose from templates designed specifically for your industry and experience level.'
    },
    {
      title: 'Real-Time Analysis',
      description: 'Get instant feedback on your resume\'s effectiveness with our comprehensive analysis tools.'
    },
    {
      title: 'Professional Guidance',
      description: 'Access expert tips and best practices to create resumes that stand out to employers.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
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
              About ResumeSetu
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Empowering job seekers across India with AI-driven resume building tools
              that help them land their dream careers.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              ResumeSetu was born from a simple observation: talented individuals were
              struggling to present their skills effectively to potential employers.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                Founded as a product of <strong>YantriIntelli</strong>, ResumeSetu addresses
                the gap between job seeker potential and resume presentation. We recognized
                that many qualified candidates were being overlooked simply because their
                resumes weren't optimized for modern recruitment processes.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                Our mission is to democratize access to professional resume building tools.
                Whether you're a fresh graduate starting your career or an experienced
                professional looking to make a career change, ResumeSetu provides the
                technology and guidance you need to succeed.
              </p>

              <p className="text-gray-700 leading-relaxed">
                Built with cutting-edge AI technology and insights from recruitment
                professionals, our platform ensures every resume meets industry standards
                and ATS requirements while highlighting what makes you unique.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <p className="text-lg text-gray-600">
              Comprehensive tools designed to give you the competitive edge
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Parent Company Section */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Powered by YantriIntelli</h2>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              ResumeSetu is proudly developed by <strong>YantriIntelli</strong>, a technology
              company focused on creating innovative solutions that bridge the gap between
              human potential and digital opportunities.
            </p>

            <p className="text-gray-600 mb-8">
              YantriIntelli specializes in building intelligent platforms that empower
              individuals and organizations to achieve their goals through technology.
            </p>

            <a
              href="https://www.yantriintelli.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Visit YantriIntelli
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Your Perfect Resume?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of successful job seekers who trust ResumeSetu
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Start Building Now
            </Link>
            <Link
              to="/contact"
              className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutScreen