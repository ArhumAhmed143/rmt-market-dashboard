import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  Building2,
  Calendar,
  Compass,
  Target,
  Award,
  BookOpen,
  FileCheck2,
  MapPin,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Layers,
} from 'lucide-react';

export const AboutPage = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-10">
      {/* Hero Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-medical-950 text-white p-8 sm:p-12 overflow-hidden shadow-xl border border-slate-700/60">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-medical-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-medical-500/20 text-medical-300 border border-medical-500/30">
            <Building2 className="w-3.5 h-3.5 text-medical-400" />
            {t('about.badge')}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            {t('about.title')}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {t('about.subtitle')}
          </p>

          {/* Quick Meta Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-4">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <Calendar className="w-5 h-5 text-medical-400 shrink-0" />
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">{t('about.foundedLabel')}</p>
                <p className="text-sm font-bold text-white">{t('about.foundedVal')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs sm:col-span-2 lg:col-span-2">
              <MapPin className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">{t('about.hqLabel')}</p>
                <p className="text-sm font-bold text-white">{t('about.hqVal')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mission Card */}
        <div className="relative rounded-2xl bg-white border border-slate-200/90 shadow-xs p-8 space-y-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-medical-50 text-medical-600 flex items-center justify-center border border-medical-200/60 shadow-xs">
            <Target className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-extrabold text-slate-900">
              {t('about.missionTitle')}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t('about.missionDesc')}
            </p>
          </div>
          <div className="pt-2 flex items-center gap-2 text-xs font-bold text-medical-600">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>FDA &bull; CE &bull; DRAP Compliant Methodologies</span>
          </div>
        </div>

        {/* Vision Card */}
        <div className="relative rounded-2xl bg-white border border-slate-200/90 shadow-xs p-8 space-y-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-200/60 shadow-xs">
            <Compass className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-extrabold text-slate-900">
              {t('about.visionTitle')}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t('about.visionDesc')}
            </p>
          </div>
          <div className="pt-2 flex items-center gap-2 text-xs font-bold text-purple-600">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Turnkey Emerging Market Technology Transfer</span>
          </div>
        </div>
      </div>

      {/* Leadership Section */}
      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-8 sm:p-10 space-y-8">
        <div className="border-b border-slate-100 pb-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 mb-2">
            <Award className="w-3.5 h-3.5 text-medical-600" />
            {t('about.leadershipTitle')}
          </div>
          <h3 className="text-2xl font-black text-slate-900">
            {t('about.leadershipTitle')}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            {t('about.leadershipSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Avatar / Badge Column */}
          <div className="lg:col-span-4 flex flex-col items-center text-center p-6 rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/70 border border-slate-200">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-medical-600 to-medical-800 text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-medical-600/20 mb-4">
              DM
            </div>
            <h4 className="text-lg font-black text-slate-900">
              {t('about.ceoName')}
            </h4>
            <p className="text-xs font-bold text-medical-600 mt-0.5">
              {t('about.ceoRole')}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-medical-50 text-medical-700 border border-medical-200">
                PhD Biomedical Eng.
              </span>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                27 Patents
              </span>
            </div>
          </div>

          {/* Bio & Credentials Details */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-3">
              <h5 className="text-base font-bold text-slate-800">
                {t('about.ceoName')} &mdash; {t('about.ceoRole')}
              </h5>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('about.ceoBio')}. Leading RMT's international biomedical engineering initiatives, Dr. Ali brings decades of pioneering device design, technology transfer, and regulatory expertise spanning Class I through Class III medical technologies.
              </p>
            </div>

            {/* Achievement Badges Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
                <FileCheck2 className="w-5 h-5 text-medical-600 mx-auto" />
                <span className="block text-xs font-bold text-slate-800">
                  {t('about.achievements.patents')}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
                <BookOpen className="w-5 h-5 text-purple-600 mx-auto" />
                <span className="block text-xs font-bold text-slate-800">
                  {t('about.achievements.publications')}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
                <ShieldCheck className="w-5 h-5 text-emerald-600 mx-auto" />
                <span className="block text-xs font-bold text-slate-800">
                  {t('about.achievements.standards')}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
                <Layers className="w-5 h-5 text-amber-600 mx-auto" />
                <span className="block text-xs font-bold text-slate-800">
                  {t('about.achievements.deployments')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dual Corporate Presence Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-medical-50 text-medical-600 flex items-center justify-center font-bold text-xs">
              US
            </div>
            <h4 className="font-extrabold text-base text-slate-900">
              {t('about.presence.usa')}
            </h4>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {t('about.presence.usaDesc')}
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs">
              PK
            </div>
            <h4 className="font-extrabold text-base text-slate-900">
              {t('about.presence.pk')}
            </h4>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {t('about.presence.pkDesc')}
          </p>
        </div>
      </div>

      {/* Cross-Link CTAs */}
      <div className="rounded-2xl bg-gradient-to-r from-medical-50 via-slate-50 to-emerald-50 border border-medical-200 p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left rtl:sm:text-right">
          <h3 className="font-black text-lg text-slate-900 flex items-center gap-2 justify-center sm:justify-start rtl:sm:justify-start">
            <Sparkles className="w-5 h-5 text-medical-600" />
            Discover RMT Engineering & Products
          </h3>
          <p className="text-xs text-slate-600 max-w-xl">
            Review our manufactured devices, ISO 13485 contract cleanrooms, and regulatory compliance programs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-medical-600 hover:bg-medical-700 text-white font-bold text-xs shadow-md shadow-medical-600/20 transition-all"
          >
            <span>{t('about.exploreProducts')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
          <Link
            to="/capabilities"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-xs transition-colors"
          >
            <span>{t('about.exploreCapabilities')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
