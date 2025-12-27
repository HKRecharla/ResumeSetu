import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { FlowProvider } from './context/FlowContext'
import { ResumeProvider } from './context/ResumeContext'
import { UserProvider } from './context/UserContext'
import Layout from './components/Layout'
import ErrorBoundary from './components/ErrorBoundary'

// Screens
import EntryScreen from './screens/EntryScreen'
import LanguageScreen from './screens/LanguageScreen'
import FresherBuilderScreen from './screens/FresherBuilderScreen'
import PreviewScreen from './screens/PreviewScreen'
import UploadScreen from './screens/UploadScreen'
import AnalysisScreen from './screens/AnalysisScreen'
import FixSuggestionsScreen from './screens/FixSuggestionsScreen'
import FixScreen from './screens/FixScreen'
import ImproveScreen from './screens/ImproveScreen'
import ConvertScreen from './screens/ConvertScreen'
import PaymentScreen from './screens/PaymentScreen'
import AuthScreen from './screens/AuthScreen'
import AboutScreen from './screens/AboutScreen'
import ContactScreen from './screens/ContactScreen'
import PrivacyPolicyScreen from './screens/PrivacyPolicyScreen'
import TermsOfServiceScreen from './screens/TermsOfServiceScreen'
import DashboardScreen from './screens/DashboardScreen'

function App() {
  return (
    <ErrorBoundary>
      <UserProvider>
        <FlowProvider>
          <ResumeProvider>
            <Router>
              <Layout>
                <Routes>
                  {/* Entry */}
                  <Route path="/" element={<EntryScreen />} />
                  <Route path="/language" element={<LanguageScreen />} />
                  
                  {/* Fresher Flow */}
                  <Route path="/build/fresher" element={<FresherBuilderScreen />} />
                  <Route path="/build/fresher/:step" element={<FresherBuilderScreen />} />
                  
                  {/* Fix Flow */}
                  <Route path="/fix/upload" element={<UploadScreen />} />
                  <Route path="/fix/analysis" element={<AnalysisScreen />} />
                  <Route path="/fix/suggestions" element={<FixSuggestionsScreen />} />
                  <Route path="/upload" element={<UploadScreen />} />
                  <Route path="/fix" element={<FixScreen />} />
                  
                  {/* Improve Flow */}
                  <Route path="/improve" element={<ImproveScreen />} />
                  
                  {/* Convert Flow */}
                  <Route path="/convert" element={<ConvertScreen />} />
                  
                  {/* Authentication */}
                  <Route path="/login" element={<AuthScreen />} />
                  <Route path="/register" element={<AuthScreen />} />
                  <Route path="/auth" element={<AuthScreen />} />
                  <Route path="/dashboard" element={<DashboardScreen />} />

                  {/* Common */}
                  <Route path="/preview" element={<PreviewScreen />} />
                  <Route path="/payment" element={<PaymentScreen />} />

                  {/* Footer Pages */}
                  <Route path="/about" element={<AboutScreen />} />
                  <Route path="/contact" element={<ContactScreen />} />
                  <Route path="/privacy" element={<PrivacyPolicyScreen />} />
                  <Route path="/terms" element={<TermsOfServiceScreen />} />
                </Routes>
              </Layout>
            </Router>
          </ResumeProvider>
        </FlowProvider>
      </UserProvider>
    </ErrorBoundary>
  )
}

export default App
