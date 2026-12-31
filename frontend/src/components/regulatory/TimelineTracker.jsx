import React from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, MonitorCheck, FileCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export const TimelineTracker = () => {
  const { t } = useTranslation();

  const events = [
    {
      date: t('regulatory.ePortalDate'),
      title: t('regulatory.ePortal'),
      description: t('regulatory.ePortalDesc'),
      icon: MonitorCheck,
      status: 'Implemented',
      link: 'services.dra.gov.pk',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      date: t('regulatory.pswDate'),
      title: t('regulatory.psw'),
      description: t('regulatory.pswDesc'),
      icon: FileCheck,
      status: 'Mandatory Active',
      link: 'psw.gov.pk',
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-medical-600" />
          {t('regulatory.digitalTitle')}
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Pakistani digital customs and regulatory transformation roadmap
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        {events.map((evt, idx) => {
          const Icon = evt.icon;
          return (
            <div
              key={idx}
              className="relative p-5 rounded-xl border border-slate-200/90 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all duration-200 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-medical-700 bg-white px-2.5 py-1 rounded-md border border-slate-200 shadow-2xs">
                  {evt.date}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${evt.badgeColor}`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {evt.status}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-medical-50 text-medical-600 border border-medical-100 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">
                    {evt.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1">
                    {evt.description}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                <span className="text-slate-400">Portal:</span>
                <span className="font-mono text-[11px] text-medical-700 font-semibold">
                  {evt.link}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimelineTracker;
