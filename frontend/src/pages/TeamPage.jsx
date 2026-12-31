import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  Users,
  Award,
  ShieldCheck,
  Cpu,
  CheckCircle2,
  FileCheck2,
  ArrowRight,
  Send,
  Sparkles,
  GraduationCap,
} from 'lucide-react';

export const TeamPage = () => {
  const { t } = useTranslation();

  const teamMembers = [
    {
      id: 'ceo',
      initials: 'DM',
      icon: Award,
      accentBg: 'bg-medical-50',
      accentText: 'text-medical-700',
      gradientFrom: 'from-medical-600',
      gradientTo: 'to-medical-800',
      borderColor: 'hover:border-medical-400',
      tagType: 'credentials',
    },
    {
      id: 'regulatory',
      initials: 'RA',
      icon: ShieldCheck,
      accentBg: 'bg-blue-50',
      accentText: 'text-blue-700',
      gradientFrom: 'from-blue-600',
      gradientTo: 'to-blue-800',
      borderColor: 'hover:border-blue-400',
      tagType: 'credentials',
    },
    {
      id: 'engineering',
      initials: 'RD',
      icon: Cpu,
      accentBg: 'bg-purple-50',
      accentText: 'text-purple-700',
      gradientFrom: 'from-purple-600',
      gradientTo: 'to-purple-800',
      borderColor: 'hover:border-purple-400',
      tagType: 'deliverables',
    },
    {
      id: 'qa',
      initials: 'QA',
      icon: CheckCircle2,
      accentBg: 'bg-emerald-50',
      accentText: 'text-emerald-700',
      gradientFrom: 'from-emerald-600',
      gradientTo: 'to-emerald-800',
      borderColor: 'hover:border-emerald-400',
      tagType: 'credentials',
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
            {t('team.badge')}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            {t('team.title')}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {t('team.subtitle')}
          </p>
        </div>
      </div>

      {/* 4 Team Member Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teamMembers.map((member) => {
          const Icon = member.icon;
          return (
            <div
              key={member.id}
              className={`rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl ${member.borderColor} transition-all duration-300 p-8 flex flex-col justify-between space-y-6 group`}
            >
              <div className="space-y-4">
                {/* Header Avatar + Role Badge */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${member.gradientFrom} ${member.gradientTo} text-white font-black text-lg flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-slate-900 group-hover:text-medical-700 transition-colors">
                        {t(`team.members.${member.id}.name`)}
                      </h3>
                      <p className="text-xs font-bold text-slate-500 mt-0.5">
                        {t(`team.members.${member.id}.role`)}
                      </p>
                    </div>
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200 shrink-0">
                    <Icon className="w-3 h-3 text-medical-600" />
                    {t(`team.members.${member.id}.badge`)}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
                  {t(`team.members.${member.id}.description`)}
                </p>

                {/* Credentials / Specialties Pill */}
                <div className="pt-2">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700 flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-medical-600 shrink-0" />
                    <span>
                      {member.tagType === 'credentials'
                        ? t(`team.members.${member.id}.credentials`)
                        : t(`team.members.${member.id}.deliverables`)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Houston & Lahore Leadership</span>
                <Link
                  to="/inquiry"
                  className="inline-flex items-center gap-1 font-bold text-medical-600 hover:text-medical-800 transition-colors"
                >
                  <span>Connect with Team</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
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
            Multidisciplinary Biomedical Engineering
          </div>
          <h3 className="text-xl font-black text-slate-900">
            {t('team.banner.title')}
          </h3>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            {t('team.banner.description')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/capabilities"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-xs transition-colors"
          >
            <span>Our Capabilities</span>
          </Link>
          <Link
            to="/inquiry"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-medical-600 hover:bg-medical-700 text-white font-bold text-xs shadow-md shadow-medical-600/20 transition-all"
          >
            <span>{t('team.banner.cta')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
