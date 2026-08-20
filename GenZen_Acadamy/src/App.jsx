import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import { lightTheme, darkTheme } from './theme/theme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import CourseEnquiryPopup from './components/CourseEnquiryPopup';

// Pages
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import AboutPage from './pages/AboutPage';
import PlacementsPage from './pages/PlacementsPage';
import ContactPage from './pages/ContactPage';

// Page transition wrapper
const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -16 }}
    transition={{ duration: 0.35 }}
  >
    {children}
  </motion.div>
);

// Disable browser native scroll restoration so we fully control scroll behavior
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

// AnimatedRoutes — needs to be inside BrowserRouter
const AnimatedRoutes = () => {
  const location = useLocation();

  // Always scroll to top on page load, reload, and route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
        <Route path="/courses" element={<PageWrapper><CoursesPage /></PageWrapper>} />
        <Route path="/courses/:id" element={<PageWrapper><CourseDetailPage /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
        <Route path="/placements" element={<PageWrapper><PlacementsPage /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  // Theme persistence
  const getInitialMode = () => {
    const saved = localStorage.getItem('genzen-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const [mode, setMode] = useState(getInitialMode);

  const toggleTheme = () => {
    setMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('genzen-theme', next);
      return next;
    });
  };

  const theme = mode === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar toggleTheme={toggleTheme} mode={mode} />
          <Box component="main" sx={{ flexGrow: 1 }}>
            <AnimatedRoutes />
          </Box>
          <Footer />
        </Box>
        <ScrollToTop />
        <CourseEnquiryPopup />
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
