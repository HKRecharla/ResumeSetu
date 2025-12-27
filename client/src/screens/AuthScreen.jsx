import { useState } from 'react';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';

function AuthScreen() {
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">ResumeSetu</h1>
          <p className="text-gray-600 mt-2">Build Professional Resumes with AI</p>
        </div>

        {/* Auth Form */}
        {authMode === 'login' ? (
          <LoginForm onSwitchToRegister={() => setAuthMode('register')} />
        ) : (
          <RegisterForm onSwitchToLogin={() => setAuthMode('login')} />
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>&copy; 2024 ResumeSetu. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-2">
            <a href="/privacy" className="hover:text-blue-600">Privacy Policy</a>
            <a href="/terms" className="hover:text-blue-600">Terms of Service</a>
            <a href="/support" className="hover:text-blue-600">Support</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthScreen;