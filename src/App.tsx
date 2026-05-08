import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AppProvider, useAppContext } from './context/AppContext';

// Layouts
import { RootLayout } from './layouts/RootLayout';

// Pages
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Profile } from './pages/Profile';
import { NotFound } from './pages/NotFound';
import { Notifications, Explore, Saved } from './pages/Stubs';
import { Spaces } from './pages/Spaces';
import { Community } from './pages/Community';
import { Messages } from './pages/Messages';

// Protected route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAppContext();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/" element={
            <ProtectedRoute>
              <RootLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Home />} />
            <Route path="explore" element={<Explore />} />
            <Route path="spaces" element={<Spaces />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="messages" element={<Messages />} />
            <Route path="saved" element={<Saved />} />
            <Route path="profile" element={<Navigate to="/profile/me" replace />} />
            <Route path="profile/:username" element={<Profile />} />
            <Route path="h/:name" element={<Community />} />
          </Route>
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
      <Toaster position="bottom-right" toastOptions={{ duration: 5000 }} />
    </AppProvider>
  );
}
