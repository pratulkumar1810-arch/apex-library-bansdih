import { lazy, Suspense, useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, SeatProvider, BookingProvider, OfflineProvider } from './context/AppContexts';
import { CustomCursor } from './components/ui/CustomCursor';
import { LoadingScreen } from './components/ui/Skeleton';
import { ToastHost } from './components/ui/Toast';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingActions } from './components/ui/FloatingActions';

/* 3D scene stays visible on every device; it self-optimizes its density on phones. */
const UniverseBackground = lazy(() => import('./components/3d/UniverseBackground').then(module => ({ default: module.UniverseBackground })));
const HomePage = lazy(() => import('./pages/Home').then(module => ({ default: module.HomePage })));
const FacilitiesPage = lazy(() => import('./pages/Facilities').then(module => ({ default: module.FacilitiesPage })));
const ShiftsPage = lazy(() => import('./pages/Shifts').then(module => ({ default: module.ShiftsPage })));
const AdmissionPage = lazy(() => import('./pages/Admission').then(module => ({ default: module.AdmissionPage })));
const GalleryPage = lazy(() => import('./pages/Gallery').then(module => ({ default: module.GalleryPage })));
const ContactPage = lazy(() => import('./pages/Contact').then(module => ({ default: module.ContactPage })));
const AdminPage = lazy(() => import('./pages/admin/AdminDashboard').then(module => ({ default: module.AdminPage })));
const StudentDashboard = lazy(() => import('./pages/dashboard/StudentDashboard').then(module => ({ default: module.StudentDashboard })));

function App() {
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize, { passive: true });
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => { window.clearTimeout(timer); window.removeEventListener('resize', handleResize); };
  }, []);
  if (loading) return <LoadingScreen />;

  return <ThemeProvider><SeatProvider><BookingProvider><OfflineProvider><Router>
    <div className="min-h-screen relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #0a0118 0%, #1a0533 30%, #0d0b1a 70%, #0a0118 100%)' }}>
      <Suspense fallback={<div className="universe-fallback fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} />}><UniverseBackground mobile={isMobile} /></Suspense>
      <CustomCursor />
      <div className="relative" style={{ zIndex: 1 }}><Navbar /><Suspense fallback={<LoadingScreen />}><Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/shifts" element={<ShiftsPage />} />
        <Route path="/admission" element={<AdmissionPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/dashboard" element={<StudentDashboard />} />
      </Routes></Suspense><Footer /><FloatingActions /><ToastHost /></div>
    </div>
  </Router></OfflineProvider></BookingProvider></SeatProvider></ThemeProvider>;
}
export default App;
