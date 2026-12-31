import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Wind,
  CircleDot,
  ShieldCheck,
  CheckCircle2,
  Clock,
  FileCheck2,
  TrendingUp,
  ArrowRight,
  Send,
  Award,
} from 'lucide-react';

export const CaseStudiesPage = () => {
  const { t } = useTranslation();

  const caseStudies = [
    {
      id: 'ventilator',
      icon: Wind,
      accentBg: 'bg-medical-50',
      accentText: 'text-medical-600',
      borderColor: 'hover:border-medical-400',
      metricIcons: [Clock, CheckCircle2, TrendingUp],
    },
    {
      id: 'microspheres',
      icon: CircleDot,
      accentBg: 'bg-purple-50',
      accentText: 'text-purple-600',
      borderColor: 'hover:border-purple-400',
      metricIcons: [FileCheck2, Award, TrendingUp],
    },
    {
      id: 'papr',
      icon: ShieldCheck,
      accentBg: 'bg-emerald-50',
      accentText: 'text-emerald-600',
      borderColor: 'hover:border-emerald-400',
      metricIcons: [TrendingUp, ShieldCheck, CheckCircle2],
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-medical-950 text-white p-8 sm:p-12 overflow-hidden shadow-xl border border-slate-700/60">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-medical-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-medical-500/20 text-medical-300 border border-medical-500/30">
            <Sparkles className="w-3.5 h-3.5 text-medical-400" />
            {t('caseStudies.badge')}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            {t('caseStudies.title')}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {t('caseStudies.subtitle')}
          </p>
        </div>
      </div>

      {/* Case Studies Cards */}
      <div className="space-y-6">
        {caseStudies.map((study) => {
          const Icon = study.icon;
          return (
            <div
              key={study.id}
              className={`rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl ${study.borderColor} transition-all duration-300 p-8 flex flex-col lg:flex-row justify-between gap-8 group`}
            >
              {/* Left Column: Details & Narrative */}
              <div className="space-y-4 flex-1">
                {/* Header Badge & Category */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl ${study.accentBg} ${study.accentText} flex items-center justify-center border border-slate-200/60 shadow-2xs group-hover:scale-105 transition-transform shrink-0`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-medical-700 block">
                      {t(`caseStudies.stories.${study.id}.category`)}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-medical-700 transition-colors">
                      {t(`caseStudies.stories.${study.id}.title`)}
                    </h3>
                  </div>
                </div>

                {/* Narrative Description */}
                <p className="text-sm text-slate-600 leading-relaxed pt-2">
                  {t(`caseStudies.stories.${study.id}.description`)}
                </p>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
                  {Object.entries(
                    t(`caseStudies.stories.${study.id}.metrics`, { returnObjects: true })
                  ).map(([key, value], idx) => {
                    const MetricIcon = study.metricIcons[idx] || CheckCircle2;
                    return (
                      <div
                        key={key}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1"
                      >
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <MetricIcon className="w-3.5 h-3.5 text-medical-600" />
                          <span className="text-[10px] font-bold uppercase tracking-wider">
                            {key}
                          </span>
                        </div>
                        <p className="text-xs font-extrabold text-slate-800">
                          {value}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Highlight Badge & CTA */}
              <div className="lg:w-72 lg:border-l lg:border-slate-100 lg:pl-8 flex flex-col justify-between space-y-6 shrink-0">
                <div className="p-4 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100/80 border border-slate-200 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Execution Highlight
                  </span>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-xs font-extrabold text-slate-900">
                      {t(`caseStudies.stories.${study.id}.badge`)}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
                    {t(`caseStudies.stories.${study.id}.summary`)}
                  </p>
                </div>

                <Link
                  to="/inquiry"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-medical-600 hover:bg-medical-700 text-white font-bold text-xs shadow-md shadow-medical-600/20 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Request Project Technical Brief</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Consultation Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-medical-50 via-slate-50 to-emerald-50 border border-medical-200 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left rtl:md:text-right">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-medical-100 text-medical-800">
            <Sparkles className="w-3.5 h-3.5 text-medical-600" />
            Rapid Concept-to-Production Velocity
          </div>
          <h3 className="text-xl font-black text-slate-900">
            {t('caseStudies.banner.title')}
          </h3>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            {t('caseStudies.banner.description')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-xs transition-colors"
          >
            <span>View Manufactured Devices</span>
          </Link>
          <Link
            to="/inquiry"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-medical-600 hover:bg-medical-700 text-white font-bold text-xs shadow-md shadow-medical-600/20 transition-all"
          >
            <span>{t('caseStudies.banner.cta')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CaseStudiesPage;
