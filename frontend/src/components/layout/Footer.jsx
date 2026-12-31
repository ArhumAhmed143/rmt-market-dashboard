import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Activity, ShieldCheck, MapPin, Mail, Award } from 'lucide-react';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-medical-600 flex items-center justify-center text-white shadow-md">
                <Activity className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                {t('nav.brand')}{' '}
                <span className="text-medical-400 font-medium text-base">
                  Technologies
                </span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              {t('footer.tagline')}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-emerald-400 border border-emerald-500/30">
                <Award className="w-3.5 h-3.5" />
                ISO 13485:2016 Quality Partner
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-blue-300 border border-blue-500/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                DRAP Form-6/7 Authorized Rep
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  {t('nav.dashboard')}
                </Link>
              </li>
              <li>
                <Link to="/imports" className="hover:text-white transition-colors">
                  {t('nav.imports')}
                </Link>
              </li>
              <li>
                <Link to="/suppliers" className="hover:text-white transition-colors">
                  {t('nav.suppliers')}
                </Link>
              </li>
              <li>
                <Link to="/regulatory" className="hover:text-white transition-colors">
                  {t('nav.regulatory')}
                </Link>
              </li>
              <li>
                <Link to="/inquiry" className="hover:text-white transition-colors">
                  {t('nav.inquiry')}
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  {t('nav.admin')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Global Presence */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Global Presence
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-medical-400 shrink-0 mt-0.5" />
                <span>
                  <strong>USA HQ:</strong> Houston, Texas
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-medical-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Pakistan HQ:</strong> Gulberg III, Lahore
                </span>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Mail className="w-4 h-4 text-medical-400 shrink-0" />
                <span>advisory@revivemedtech.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="border-t border-slate-800/80 pt-6 text-xs text-slate-500 space-y-2">
          <p className="leading-relaxed">{t('footer.disclaimer')}</p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 text-slate-400">
            <span>© {new Date().getFullYear()} Revive Medical Technologies. {t('footer.rights')}</span>
            <span>{t('footer.credentials')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
