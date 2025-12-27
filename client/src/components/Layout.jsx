import { useLocation, Link } from 'react-router-dom'
import { useTranslation } from '../hooks/useTranslation'
import LanguageSelector from './LanguageSelector'
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react'

function Layout({ children }) {
  const location = useLocation()
  const { t } = useTranslation()
  const isHome = location.pathname === '/'

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header - shown on all pages except home */}
      {!isHome && (
        <header className="bg-white border-b border-gray-200 px-4 py-3">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">RS</span>
              </div>
              <span className="font-semibold text-gray-900">ResumeSetu</span>
            </a>

            {/* Language Selector */}
            <LanguageSelector />
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer - comprehensive */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-12">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">RS</span>
                </div>
                <span className="font-bold text-xl">ResumeSetu</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Create professional, ATS-friendly resumes that get you noticed.
                Powered by AI and trusted by thousands of job seekers across India.
              </p>
              <div className="text-xs text-gray-400">
                A product by{' '}
                <a
                  href="https://www.yantriintelli.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
                >
                  YantriIntelli
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="text-gray-300 hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-gray-300 hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            {/* Features */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Features</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/build/fresher" className="text-gray-300 hover:text-white transition-colors">
                    Resume Builder
                  </Link>
                </li>
                <li>
                  <Link to="/fix/upload" className="text-gray-300 hover:text-white transition-colors">
                    ATS Optimization
                  </Link>
                </li>
                <li>
                  <Link to="/build/fresher" className="text-gray-300 hover:text-white transition-colors">
                    Template Library
                  </Link>
                </li>
                <li>
                  <Link to="/convert" className="text-gray-300 hover:text-white transition-colors">
                    Format Converter
                  </Link>
                </li>
                <li>
                  <Link to="/fix/upload" className="text-gray-300 hover:text-white transition-colors">
                    Resume Analysis
                  </Link>
                </li>
                <li>
                  <Link to="/build/fresher" className="text-gray-300 hover:text-white transition-colors">
                    Premium Templates
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Get in Touch</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-gray-300">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <a href="mailto:info@yantriintelli.com" className="hover:text-white transition-colors">
                    info@yantriintelli.com
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <a href="tel:+918523897119" className="hover:text-white transition-colors">
                    +91 8523897119
                  </a>
                </div>
                <div className="flex items-start gap-3 text-gray-300">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    Bengaluru, Karnataka<br />
                    India
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6">
                <h4 className="font-medium mb-3">Follow Us</h4>
                <div className="flex gap-3">
                  <a href="https://www.linkedin.com/company/yantriintelli" target="_blank" rel="noopener noreferrer"
                     className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors">
                    <span className="text-xs">in</span>
                  </a>
                  <a href="https://twitter.com/yantriintelli" target="_blank" rel="noopener noreferrer"
                     className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors">
                    <span className="text-xs">𝕏</span>
                  </a>
                  <a href="https://www.instagram.com/yantriintelli" target="_blank" rel="noopener noreferrer"
                     className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors">
                    <span className="text-xs">📷</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-sm text-gray-400 text-center md:text-left">
                © {new Date().getFullYear()} ResumeSetu by{' '}
                <a
                  href="https://www.yantriintelli.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300"
                >
                  YantriIntelli
                </a>
                . All rights reserved.
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-400">
                <Link to="/privacy" className="hover:text-white transition-colors">
                  Privacy
                </Link>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms
                </Link>
                <span>Made with ❤️ in India</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
