import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import PublicLayout from './layouts/PublicLayout';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import ProviderManagement from './pages/ProviderManagement';
import SettingsPage from './pages/SettingsPage';
import ModelManagement from './pages/ModelManagement';
import ChatPage from './pages/ChatPage';
// Placeholders for other admin pages
import { AuthProvider, useAuth } from './context/AuthContext';

const Placeholder = ({ title }) => <div className="p-10 font-display text-4xl">{title} (Coming Soon)</div>;

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-10">Loading...</div>;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/chat" replace />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/chat" element={
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            } />
            <Route path="/chat/:conversationId" element={
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            } />
            <Route path="/settings" element={
              <ProtectedRoute>
                <SettingsPage initialTab="api-keys" simpleMode={true} />
              </ProtectedRoute>
            } />
          </Route>

          {/* Admin Routes (Dashboard Only) */}
          <Route path="/admin" element={
            <ProtectedRoute adminOnly={true}>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="providers" element={<ProviderManagement />} />
            {/* Other Admin Routes */}
            <Route path="users" element={<Placeholder title="Users" />} />
            <Route path="conversations" element={<Placeholder title="Conversations" />} />
            <Route path="credits" element={<Placeholder title="Credits" />} />
            <Route path="analytics" element={<Placeholder title="Analytics" />} />
            <Route path="notifications" element={<Placeholder title="Notifications" />} />
            <Route path="templates" element={<Placeholder title="Templates" />} />
            <Route path="knowledge" element={<Placeholder title="Knowledge Base" />} />
            <Route path="moderation" element={<Placeholder title="Moderation" />} />
            <Route path="logs" element={<Placeholder title="Audit Logs" />} />
            <Route path="support" element={<Placeholder title="Support" />} />
          </Route>

          {/* Shared Management Routes (Accessible to all logged in users) */}
          {/* We reuse AdminLayout for consistency, but wrap in standard ProtectedRoute */}
          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route path="models" element={<ModelManagement />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="api-keys" element={<SettingsPage />} />
          </Route>

          {/* Convenience Redirects */}
          <Route path="/providers" element={<Navigate to="/admin/providers" replace />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
