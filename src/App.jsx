import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';

import Meals from './pages/Meals';
import MealDetails from './pages/MealDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import PostMeal from './pages/PostMeal';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';

// Pages that show Navbar + Footer
const HIDE_FOOTER_PATHS = ['/login', '/register'];

const Layout = ({ children }) => {
  const showFooter = !HIDE_FOOTER_PATHS.some((p) => window.location.pathname === p);
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-dark-950 text-dark-900 dark:text-white transition-colors duration-500">
      <Navbar />
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      {showFooter && <Footer />}
    </div>
  );
};

const App = () => (
  <ThemeProvider>
    <AuthProvider>
      <ScrollToTop />
      <Layout>

        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/meals" element={<Meals />} />
          <Route path="/meals/:id" element={<MealDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected — any authenticated user */}
          <Route path="/profile" element={
            <ProtectedRoute><Profile /></ProtectedRoute>
          } />
          <Route path="/orders" element={
            <ProtectedRoute><Orders /></ProtectedRoute>
          } />

          {/* Protected — Cook only */}
          <Route path="/dashboard" element={
            <ProtectedRoute role="cook"><Dashboard /></ProtectedRoute>
          } />
          <Route path="/post-meal" element={
            <ProtectedRoute role="cook"><PostMeal /></ProtectedRoute>
          } />

          {/* Protected — Admin only */}
          <Route path="/admin" element={
            <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
          } />

          {/* 404 */}
          <Route path="*" element={
            <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
              <div className="text-8xl mb-6">🍽️</div>
              <h1 className="font-display font-bold text-5xl text-dark-900 dark:text-white mb-4">404</h1>
              <p className="text-dark-600 dark:text-dark-400 text-xl mb-8">Oops! This page doesn't exist.</p>
              <a href="/" className="btn-primary text-base px-8 py-4">Go Home</a>
            </div>
          } />
        </Routes>
      </Layout>
    </AuthProvider>
  </ThemeProvider>
);

export default App;
