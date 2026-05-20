/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {BrowserRouter as Router, Routes, Route, Navigate, useLocation} from 'react-router-dom';
import {AppProvider, useAppContext} from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Users from './pages/Users';
import UserDetail from './pages/UserDetail';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Messages from './pages/Messages';
import AdminLogs from './pages/AdminLogs';
import StyleGuide from './pages/StyleGuide';
import Settings from './pages/Settings';
import Intel from './pages/Intel';
import Mesh from './pages/Mesh';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

function ProtectedRoute({children}: {children: React.ReactNode}) {
  const {user} = useAppContext();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{from: location}} replace />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <Router>
      <AppProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/*" element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/users" element={<Users />} />
                  <Route path="/user/:id" element={<UserDetail />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/messages" element={<Messages />} />
                  <Route path="/logs" element={<AdminLogs />} />
                  <Route path="/style-guide" element={<StyleGuide />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/intel" element={<Intel />} />
                  <Route path="/mesh" element={<Mesh />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          } />
        </Routes>
      </AppProvider>
    </Router>
  );
}

