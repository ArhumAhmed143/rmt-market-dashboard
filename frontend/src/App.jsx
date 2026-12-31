import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import DashboardPage from './pages/DashboardPage';
import ImportsPage from './pages/ImportsPage';
import SuppliersPage from './pages/SuppliersPage';
import RegulatoryPage from './pages/RegulatoryPage';
import InquiryPage from './pages/InquiryPage';
import AdminPage from './pages/AdminPage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import CapabilitiesPage from './pages/CapabilitiesPage';
import ClientsPage from './pages/ClientsPage';
import CertificationsPage from './pages/CertificationsPage';
import TeamPage from './pages/TeamPage';
import CaseStudiesPage from './pages/CaseStudiesPage';

export function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-medical-100 selection:text-medical-800">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
          <Routes>
            {/* Market Intelligence Routes */}
            <Route path="/" element={<DashboardPage />} />
            <Route path="/imports" element={<ImportsPage />} />
            <Route path="/suppliers" element={<SuppliersPage />} />
            <Route path="/regulatory" element={<RegulatoryPage />} />
            <Route path="/inquiry" element={<InquiryPage />} />
            <Route path="/admin" element={<AdminPage />} />

            {/* RMT Company Portfolio Routes */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/capabilities" element={<CapabilitiesPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}


export default App;
