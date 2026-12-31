import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Activity,
  PieChart,
  Globe2,
  ShieldCheck,
  Send,
  Lock,
  Menu,
  X,
  ChevronDown,
  Building2,
  PackageCheck,
  Wrench,
  Award,
  Users,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import LanguageToggle from './LanguageToggle';

export const Navbar = () => {
  const { t } = useTranslation();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Market Intelligence navigation links (existing)
  const marketLinks = [
    { to: '/', label: t('nav.dashboard'), icon: Activity },
    { to: '/imports', label: t('nav.imports'), icon: PieChart },
    { to: '/suppliers', label: t('nav.suppliers'), icon: Globe2 },
    { to: '/regulatory', label: t('nav.regulatory'), icon: ShieldCheck },
  ];

  // RMT Company Portfolio navigation links (new)
  const companyLinks = [
    { to: '/about', label: t('nav.about'), icon: Building2 },
    { to: '/products', label: t('nav.products'), icon: PackageCheck },
    { to: '/capabilities', label: t('nav.capabilities'), icon: Wrench },
    { to: '/certifications', label: t('nav.certifications'), icon: Award },
    { to: '/clients', label: t('nav.clients'), icon: Users },
    { to: '/team', label: t('nav.team'), icon: GraduationCap },
    { to: '/case-studies', label: t('nav.caseStudies'), icon: Sparkles },
  ];

  // Action links
  const actionLinks = [
    { to: '/inquiry', label: t('nav.inquiry'), icon: Send },
    { to: '/admin', label: t('nav.admin'), icon: Lock },
  ];

  const companyPaths = ['/about', '/products', '/capabilities', '/certifications', '/clients', '/team', '/case-studies'];
  const isCompanyActive = companyPaths.includes(location.pathname);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setCompanyDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    setCompanyDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-medical-600 to-medical-800 flex items-center justify-center text-white shadow-md shadow-medical-600/20 group-hover:scale-105 transition-transform">
              <Activity className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-slate-900">
                  {t('nav.brand')}
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-medical-50 text-medical-700 border border-medical-200">
                  RMT
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 tracking-wider">
                {t('nav.subBrand')}
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Market Intelligence Links */}
            {marketLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-all ${isActive
                      ? 'bg-medical-50 text-medical-700 font-semibold shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                    }`
                  }
                >
                  <Icon className="w-3.5 h-3.5 opacity-75" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}

            {/* Visual Divider between Market & Company */}
            <div className="h-5 w-px bg-slate-200 mx-1" aria-hidden="true" />

            {/* Company Dropdown Menu */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setCompanyDropdownOpen(true)}
              onMouseLeave={() => setCompanyDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setCompanyDropdownOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${isCompanyActive
                  ? 'bg-medical-50 text-medical-700 font-bold shadow-2xs border border-medical-200/60'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                aria-expanded={companyDropdownOpen}
              >
                <Building2 className="w-3.5 h-3.5 text-medical-600" />
                <span>{t('nav.company')}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${companyDropdownOpen ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {/* Dropdown Box */}
              {companyDropdownOpen && (
                <div className="absolute top-full ltr:left-0 rtl:right-0 mt-1 w-60 rounded-2xl bg-white border border-slate-200 shadow-xl py-2 z-50">
                  <div className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                    {t('nav.company')}
                  </div>
                  {companyLinks.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.to;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={() => setCompanyDropdownOpen(false)}
                        className={`flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium transition-colors ${isActive
                          ? 'bg-medical-50 text-medical-700 font-bold'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-medical-600'
                          }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-medical-600' : 'text-slate-400'}`} />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Visual Divider before Action Links */}
            <div className="h-5 w-px bg-slate-200 mx-1" aria-hidden="true" />

            {/* Action Links (Inquiry & Admin) */}
            {actionLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-all ${isActive
                      ? 'bg-medical-50 text-medical-700 font-semibold shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                    }`
                  }
                >
                  <Icon className="w-3.5 h-3.5 opacity-75" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Language Switcher */}
          <div className="hidden lg:flex items-center gap-3">
            <LanguageToggle />
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-4 space-y-1 shadow-lg max-h-[80vh] overflow-y-auto">
          {/* Market Intelligence Links */}
          <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {t('nav.subBrand')}
          </div>
          {marketLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${isActive
                    ? 'bg-medical-50 text-medical-700 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`
                }
              >
                <Icon className="w-4 h-4 text-medical-600" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          {/* Company Accordion on Mobile */}
          <div className="border-t border-slate-100 pt-2 mt-2">
            <button
              type="button"
              onClick={() => setMobileCompanyOpen(!mobileCompanyOpen)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${isCompanyActive
                ? 'bg-medical-50 text-medical-700 font-bold'
                : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                }`}
            >
              <div className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-medical-600" />
                <span>{t('nav.company')}</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${mobileCompanyOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>

            {mobileCompanyOpen && (
              <div className="ltr:pl-6 rtl:pr-6 space-y-1 py-1 mt-1 border-l-2 ltr:border-medical-100 rtl:border-r-2 rtl:border-l-0">
                {companyLinks.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.to;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${isActive
                        ? 'bg-medical-50 text-medical-700 font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                    >
                      <Icon className="w-3.5 h-3.5 text-medical-600" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>

          {/* Action Links */}
          <div className="border-t border-slate-100 pt-2 mt-2">
            {actionLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${isActive
                      ? 'bg-medical-50 text-medical-700 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 text-medical-600" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
