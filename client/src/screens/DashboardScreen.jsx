import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import {
  FileText,
  Download,
  Crown,
  Plus,
  RefreshCw,
  Zap,
  User,
  Settings,
  LogOut
} from 'lucide-react';

function DashboardScreen() {
  const navigate = useNavigate();
  const { user, isPremium, downloadCount, isAuthenticated, logout } = useUser();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const flowCards = [
    {
      title: 'Create New Resume',
      description: 'Build a professional resume from scratch',
      icon: Plus,
      color: 'bg-blue-500',
      action: () => navigate('/build/fresher/1')
    },
    {
      title: 'Improve Resume',
      description: 'Upload and enhance your existing resume',
      icon: RefreshCw,
      color: 'bg-green-500',
      action: () => navigate('/improve')
    },
    {
      title: 'Convert Format',
      description: 'Transform your resume style and format',
      icon: Zap,
      color: 'bg-purple-500',
      action: () => navigate('/convert')
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-blue-600">ResumeSetu</h1>
            </div>

            <div className="flex items-center gap-4">
              {/* Premium Badge */}
              {isPremium && (
                <div className="flex items-center gap-2 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                  <Crown className="w-4 h-4" />
                  Premium
                </div>
              )}

              {/* User Menu */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-gray-700 font-medium">{user?.name}</span>

                <button
                  onClick={handleLogout}
                  className="ml-2 p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name?.split(' ')[0]}! 👋
          </h2>
          <p className="text-gray-600">
            Ready to create or improve your resume? Choose an option below to get started.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {user?.resumeCount || 0}
                </h3>
                <p className="text-gray-600">Resumes Created</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Download className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {downloadCount || 0}
                </h3>
                <p className="text-gray-600">Downloads</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                isPremium ? 'bg-yellow-100' : 'bg-gray-100'
              }`}>
                <Crown className={`w-6 h-6 ${
                  isPremium ? 'text-yellow-600' : 'text-gray-400'
                }`} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {isPremium ? 'Premium' : 'Free'}
                </h3>
                <p className="text-gray-600">Account Type</p>
              </div>
            </div>
          </div>
        </div>

        {/* Flow Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {flowCards.map((card, index) => (
            <div
              key={index}
              onClick={card.action}
              className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 ${card.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {card.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-blue-600 font-medium text-sm group-hover:text-blue-700">
                  Get Started →
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Premium CTA for Free Users */}
        {!isPremium && (
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Upgrade to Premium</h3>
                <p className="text-blue-100 mb-4">
                  Get unlimited downloads, no watermarks, and exclusive templates
                </p>
                <button
                  onClick={() => {
                    if (!isAuthenticated) {
                      navigate('/auth', {
                        state: {
                          reason: 'upgrade_premium',
                          message: 'Please log in to upgrade to premium',
                          redirectAfter: '/payment'
                        }
                      })
                    } else {
                      navigate('/payment')
                    }
                  }}
                  className="bg-white text-blue-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Upgrade Now
                </button>
              </div>
              <Crown className="w-16 h-16 text-blue-200" />
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/templates')}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Browse Templates
            </button>
            <button
              onClick={() => navigate('/profile')}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Account Settings
            </button>
            <button
              onClick={() => navigate('/help')}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Help & Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardScreen;