import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  PackageCheck,
  Wind,
  ShieldCheck,
  CircleDot,
  HeartPulse,
  Navigation,
  Cpu,
  ArrowRight,
  Send,
  Sparkles,
  CheckCircle2,
  Layers,
} from 'lucide-react';

export const ProductsPage = () => {
  const { t } = useTranslation();

  const products = [
    {
      id: 'ventilator',
      icon: Wind,
      color: 'medical',
      badgeColor: 'emerald',
    },
    {
      id: 'papr',
      icon: ShieldCheck,
      color: 'blue',
      badgeColor: 'blue',
    },
    {
      id: 'microspheres',
      icon: CircleDot,
      color: 'purple',
      badgeColor: 'purple',
    },
    {
      id: 'stents',
      icon: HeartPulse,
      color: 'rose',
      badgeColor: 'rose',
    },
    {
      id: 'catheters',
      icon: Navigation,
      color: 'amber',
      badgeColor: 'amber',
    },
    {
      id: 'custom',
      icon: Cpu,
      color: 'emerald',
      badgeColor: 'slate',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-medical-950 text-white p-8 sm:p-12 overflow-hidden shadow-xl border border-slate-700/60">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-medical-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-medical-500/20 text-medical-300 border border-medical-500/30">
            <PackageCheck className="w-3.5 h-3.5 text-medical-400" />
            {t('products.badge')}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            {t('products.title')}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {t('products.subtitle')}
          </p>
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="group relative rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-medical-300 transition-all duration-300 p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Top Row: Icon + Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className="w-12 h-12 rounded-xl bg-medical-50 text-medical-600 group-hover:bg-medical-600 group-hover:text-white transition-colors flex items-center justify-center border border-medical-200/60 shadow-2xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {t(`products.items.${item.id}.badge`)}
                  </span>
                </div>

                {/* Category & Title */}
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-medical-700 block mb-1">
                    {t(`products.items.${item.id}.category`)}
                  </span>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-medical-700 transition-colors">
                    {t(`products.items.${item.id}.title`)}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed min-h-[48px]">
                  {t(`products.items.${item.id}.description`)}
                </p>
              </div>

              {/* Bottom Card Action */}
              <div className="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-400">
                  ISO 13485 QMS
                </span>
                <Link
                  to="/inquiry"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-medical-600 text-slate-700 hover:text-white text-xs font-bold transition-all shadow-2xs group-hover:bg-medical-600 group-hover:text-white"
                >
                  <Send className="w-3 h-3" />
                  <span>{t('products.ctaInquire')}</span>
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
            Turnkey Engineering & Contract Cleanrooms
          </div>
          <h3 className="text-xl font-black text-slate-900">
            {t('products.banner.title')}
          </h3>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            {t('products.banner.description')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/capabilities"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-xs transition-colors"
          >
            <span>View All Capabilities</span>
          </Link>
          <Link
            to="/inquiry"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-medical-600 hover:bg-medical-700 text-white font-bold text-xs shadow-md shadow-medical-600/20 transition-all"
          >
            <span>{t('products.banner.cta')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
