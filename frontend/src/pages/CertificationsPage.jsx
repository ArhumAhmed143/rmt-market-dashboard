import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  FileCheck2,
  Building,
  Layers,
  ArrowRight,
  Send,
  Sparkles,
  Globe2,
} from 'lucide-react';

export const CertificationsPage = () => {
  const { t } = useTranslation();

  const credentials = [
    {
      id: 'iso',
      icon: Award,
      accentBg: 'bg-emerald-50',
      accentText: 'text-emerald-600',
      borderColor: 'hover:border-emerald-400',
    },
    {
      id: 'fda',
      icon: ShieldCheck,
      accentBg: 'bg-medical-50',
      accentText: 'text-medical-600',
      borderColor: 'hover:border-medical-400',
    },
    {
      id: 'ce',
      icon: Globe2,
      accentBg: 'bg-blue-50',
      accentText: 'text-blue-600',
      borderColor: 'hover:border-blue-400',
    },
    {
      id: 'drap',
      icon: Building,
      accentBg: 'bg-purple-50',
      accentText: 'text-purple-600',
      borderColor: 'hover:border-purple-400',
    },
    {
      id: 'technologies',
      icon: Layers,
      accentBg: 'bg-amber-50',
      accentText: 'text-amber-600',
      borderColor: 'hover:border-amber-400',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-medical-950 text-white p-8 sm:p-12 overflow-hidden shadow-xl border border-slate-700/60">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-medical-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-medical-500/20 text-medical-300 border border-medical-500/30">
            <Award className="w-3.5 h-3.5 text-medical-400" />
            {t('certifications.badge')}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            {t('certifications.title')}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {t('certifications.subtitle')}
          </p>
        </div>
      </div>

      {/* 5 Credential Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {credentials.map((cred) => {
          const Icon = cred.icon;
          return (
            <div
              key={cred.id}
              className={`rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl ${cred.borderColor} transition-all duration-300 p-6 flex flex-col justify-between space-y-5 group`}
            >
              <div className="space-y-3">
                {/* Header Icon + Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className={`w-12 h-12 rounded-xl ${cred.accentBg} ${cred.accentText} flex items-center justify-center border border-slate-200/60 shadow-2xs group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {t(`certifications.items.${cred.id}.badge`)}
                  </span>
                </div>

                {/* Category & Title */}
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-medical-700 block mb-1">
                    {t(`certifications.items.${cred.id}.category`)}
                  </span>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-medical-700 transition-colors">
                    {t(`certifications.items.${cred.id}.title`)}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t(`certifications.items.${cred.id}.description`)}
                </p>
              </div>

              {/* Card Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Audited & Verified</span>
                <Link
                  to="/inquiry"
                  className="inline-flex items-center gap-1 font-bold text-medical-600 hover:text-medical-800 transition-colors"
                >
                  <span>Request Certificate</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Cross-Link Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-medical-50 via-slate-50 to-emerald-50 border border-medical-200 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left rtl:md:text-right">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-medical-100 text-medical-800">
            <Sparkles className="w-3.5 h-3.5 text-medical-600" />
            Statutory & Quality Compliance
          </div>
          <h3 className="text-xl font-black text-slate-900">
            {t('certifications.banner.title')}
          </h3>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            {t('certifications.banner.description')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/regulatory"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-xs transition-colors"
          >
            <span>DRAP Regulatory Guide</span>
          </Link>
          <Link
            to="/inquiry"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-medical-600 hover:bg-medical-700 text-white font-bold text-xs shadow-md shadow-medical-600/20 transition-all"
          >
            <span>{t('certifications.banner.cta')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CertificationsPage;
