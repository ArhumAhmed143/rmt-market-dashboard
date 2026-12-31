import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  Users,
  Globe2,
  GraduationCap,
  Factory,
  Handshake,
  CheckCircle2,
  Lock,
  ArrowRight,
  Send,
  Sparkles,
  Building2,
} from 'lucide-react';

export const ClientsPage = () => {
  const { t } = useTranslation();

  const clientCategories = [
    {
      id: 'international',
      icon: Globe2,
      accentBg: 'bg-medical-50',
      accentText: 'text-medical-600',
      borderColor: 'hover:border-medical-400',
      isConfidential: true,
      partners: [
        'Global Cardiovascular OEM (USA)',
        'In Vitro Diagnostics Manufacturer (EU)',
        'Critical Care Technologies Group (Middle East)',
      ],
    },
    {
      id: 'academic',
      icon: GraduationCap,
      accentBg: 'bg-purple-50',
      accentText: 'text-purple-600',
      borderColor: 'hover:border-purple-400',
      isConfidential: false,
      partners: [
        'Riphah International University',
        'National University of Sciences and Technology (NUST)',
      ],
    },
    {
      id: 'industrial',
      icon: Factory,
      accentBg: 'bg-blue-50',
      accentText: 'text-blue-600',
      borderColor: 'hover:border-blue-400',
      isConfidential: false,
      partners: [
        'Alsons Group',
        'Mediplas',
      ],
    },
    {
      id: 'jv',
      icon: Handshake,
      accentBg: 'bg-emerald-50',
      accentText: 'text-emerald-600',
      borderColor: 'hover:border-emerald-400',
      isConfidential: false,
      partners: [
        'Guangdong Baihe Medical Technology (China)',
      ],
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-medical-950 text-white p-8 sm:p-12 overflow-hidden shadow-xl border border-slate-700/60">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-medical-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-medical-500/20 text-medical-300 border border-medical-500/30">
            <Users className="w-3.5 h-3.5 text-medical-400" />
            {t('clients.badge')}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            {t('clients.title')}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {t('clients.subtitle')}
          </p>
        </div>
      </div>

      {/* 4 Client Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {clientCategories.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.id}
              className={`rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl ${cat.borderColor} transition-all duration-300 p-8 flex flex-col justify-between space-y-6 group`}
            >
              <div className="space-y-4">
                {/* Header Icon + Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className={`w-14 h-14 rounded-2xl ${cat.accentBg} ${cat.accentText} flex items-center justify-center border border-slate-200/60 shadow-2xs group-hover:scale-105 transition-transform`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                    {cat.isConfidential ? (
                      <Lock className="w-3 h-3 text-purple-600" />
                    ) : (
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    )}
                    {t(`clients.categories.${cat.id}.badge`)}
                  </span>
                </div>

                {/* Category Title & Description */}
                <div>
                  <h3 className="text-xl font-black text-slate-900 group-hover:text-medical-700 transition-colors">
                    {t(`clients.categories.${cat.id}.title`)}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                    {t(`clients.categories.${cat.id}.description`)}
                  </p>
                </div>

                {/* Partner Logo/Name Placeholders */}
                <div className="pt-2 space-y-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Partners & Collaborators
                  </span>
                  <div className="space-y-2">
                    {cat.partners.map((partnerName, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80 group-hover:bg-slate-50/80 transition-colors"
                      >
                        <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 font-bold text-xs shadow-2xs">
                          <Building2 className="w-3.5 h-3.5 text-medical-600" />
                        </div>
                        <span className="text-xs font-bold text-slate-800">
                          {partnerName}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Strategic Alliance</span>
                <Link
                  to="/inquiry"
                  className="inline-flex items-center gap-1 font-bold text-medical-600 hover:text-medical-800 transition-colors"
                >
                  <span>Inquire Collaboration</span>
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
            Global Collaboration & Joint Ventures
          </div>
          <h3 className="text-xl font-black text-slate-900">
            {t('clients.banner.title')}
          </h3>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            {t('clients.banner.description')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-xs transition-colors"
          >
            <span>Learn About RMT</span>
          </Link>
          <Link
            to="/inquiry"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-medical-600 hover:bg-medical-700 text-white font-bold text-xs shadow-md shadow-medical-600/20 transition-all"
          >
            <span>{t('clients.banner.cta')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ClientsPage;
