import React from 'react';

export const MarketOverviewCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendPositive = true,
  badgeText,
  highlight = false,
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 border ${
        highlight
          ? 'bg-gradient-to-br from-medical-900 to-slate-900 text-white border-medical-700 shadow-md'
          : 'bg-white text-slate-900 border-slate-200/90 shadow-xs hover:border-medical-300'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p
            className={`text-xs font-semibold uppercase tracking-wider ${
              highlight ? 'text-medical-200' : 'text-slate-500'
            }`}
          >
            {title}
          </p>
          <div className="flex items-baseline gap-2 pt-1">
            <span
              className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                highlight ? 'text-white' : 'text-slate-900'
              }`}
            >
              {value}
            </span>
            {trend && (
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  trendPositive
                    ? highlight
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}
              >
                {trend}
              </span>
            )}
          </div>
        </div>

        {Icon && (
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
              highlight
                ? 'bg-white/10 text-medical-300 border border-white/10'
                : 'bg-medical-50 text-medical-600 border border-medical-100'
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {subtitle && (
        <p
          className={`mt-3 text-xs leading-relaxed ${
            highlight ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          {subtitle}
        </p>
      )}

      {badgeText && (
        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <span
            className={`text-[11px] font-medium px-2 py-0.5 rounded ${
              highlight
                ? 'bg-medical-800/80 text-medical-200'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {badgeText}
          </span>
        </div>
      )}
    </div>
  );
};

export default MarketOverviewCard;
