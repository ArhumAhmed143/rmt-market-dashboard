import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  Wrench,
  Cpu,
  ShieldCheck,
  Factory,
  Microscope,
  CheckCircle2,
  ArrowRight,
  Send,
  Sparkles,
  FileCheck2,
  Layers,
} from 'lucide-react';

export const CapabilitiesPage = () => {
  const { t } = useTranslation();

  const services = [
    {
      id: 'rnd',
      icon: Cpu,
      accentBg: 'bg-medical-50',
      accentText: 'text-medical-600',
      borderColor: 'hover:border-medical-400',
      interest: 'contract_mfg',
    },
    {
      id: 'regulatory',
      icon: ShieldCheck,
      accentBg: 'bg-blue-50',
      accentText: 'text-blue-600',
      borderColor: 'hover:border-blue-400',
      interest: 'regulatory_advisory',
    },
    {
      id: 'mfg',
      icon: Factory,
      accentBg: 'bg-emerald-50',
      accentText: 'text-emerald-600',
      borderColor: 'hover:border-emerald-400',
      interest: 'contract_mfg',
    },
    {
      id: 'testing',
      icon: Microscope,
      accentBg: 'bg-purple-50',
      accentText: 'text-purple-600',
      borderColor: 'hover:border-purple-400',
      interest: 'regulatory_advisory',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-medical-950 text-white p-8 sm:p-12 overflow-hidden shadow-xl border border-slate-700/60">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-medical-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-medical-500/20 text-medical-300 border border-medical-500/30">
            <Wrench className="w-3.5 h-3.5 text-medical-400" />
            {t('capabilities.badge')}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            {t('capabilities.title')}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {t('capabilities.subtitle')}
          </p>
        </div>
      </div>

      {/* 4 Service Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((svc) => {
          const Icon = svc.icon;
          return (
            <div
              key={svc.id}
              className={`rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl ${svc.borderColor} transition-all duration-300 p-8 flex flex-col justify-between space-y-6 group`}
            >
              <div className="space-y-4">
                {/* Icon & Deliverable Tag */}
                <div className="flex items-center justify-between gap-3">
                  <div className={`w-14 h-14 rounded-2xl ${svc.accentBg} ${svc.accentText} flex items-center justify-center border border-slate-200/60 shadow-2xs group-hover:scale-105 transition-transform`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Verified RMT Capability
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-black text-slate-900 group-hover:text-medical-700 transition-colors">
                  {t(`capabilities.services.${svc.id}.title`)}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t(`capabilities.services.${svc.id}.description`)}
                </p>

                {/* Deliverables Pill Box */}
                <div className="pt-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    Key Deliverables & Standards
                  </span>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700 flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-medical-600 shrink-0" />
                    <span>{t(`capabilities.services.${svc.id}.deliverables`)}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">
                  Global & Emerging Jurisdictions
                </span>
                <Link
                  to="/inquiry"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-medical-600 hover:bg-medical-700 text-white font-bold text-xs shadow-md shadow-medical-600/20 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t('capabilities.ctaInquire')}</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cross-Link Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-medical-50 via-slate-50 to-emerald-50 border border-medical-200 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left rtl:md:text-right">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-medical-100 text-medical-800">
            <Sparkles className="w-3.5 h-3.5 text-medical-600" />
            ISO 13485:2016 Certified Infrastructure
          </div>
          <h3 className="text-xl font-black text-slate-900">
            {t('capabilities.banner.title')}
          </h3>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            {t('capabilities.banner.description')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-xs transition-colors"
          >
            <span>View Devices Built</span>
          </Link>
          <Link
            to="/inquiry"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-medical-600 hover:bg-medical-700 text-white font-bold text-xs shadow-md shadow-medical-600/20 transition-all"
          >
            <span>{t('capabilities.banner.cta')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CapabilitiesPage;
