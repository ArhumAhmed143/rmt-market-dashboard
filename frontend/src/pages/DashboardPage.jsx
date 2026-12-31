import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  TrendingUp,
  PackageCheck,
  Ship,
  Users,
  Globe,
  Building2,
  ArrowRight,
  ShieldCheck,
  PieChart as PieIcon,
  Sparkles,
  Loader2,
  AlertTriangle,
} from 'lucide-react';
import { marketApi } from '../api/client';
import MarketOverviewCard from '../components/dashboard/MarketOverviewCard';
import CategoryPieChart from '../components/charts/CategoryPieChart';
import SupplierBarChart from '../components/charts/SupplierBarChart';

export const DashboardPage = () => {
  const { t } = useTranslation();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [overview, setOverview] = useState(null);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [ovData, catData, supData] = await Promise.all([
        marketApi.getOverview(),
        marketApi.getCategories(),
        marketApi.getSuppliers(),
      ]);
      setOverview(ovData);
      setCategories(catData);
      setSuppliers(supData);
    } catch (err) {
      console.error('Failed to load market data:', err);
      setError(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 text-medical-600 animate-spin" />
        <p className="text-xs font-semibold text-slate-500">{t('common.loading')}</p>
      </div>
    );
  }

  if (error || !overview) {
    return (
      <div className="max-w-2xl mx-auto my-16 p-8 bg-white rounded-2xl border border-rose-200 text-center space-y-4 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-lg text-slate-900">Connection Error</h3>
        <p className="text-xs text-slate-500">{error || 'Data could not be retrieved.'}</p>
        <button
          onClick={fetchData}
          className="px-4 py-2 rounded-xl bg-medical-600 text-white text-xs font-bold hover:bg-medical-700 transition-colors"
        >
          {t('common.retry')}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-medical-950 via-slate-900 to-medical-900 text-white p-8 sm:p-12 shadow-xl border border-medical-800">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-medical-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-medical-500/20 text-medical-300 border border-medical-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            {t('dashboard.lastUpdated')}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            {t('dashboard.title')}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {t('dashboard.subtitle')}
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <Link
              to="/inquiry"
              className="px-5 py-3 rounded-xl bg-medical-600 hover:bg-medical-500 text-white text-xs font-bold shadow-lg shadow-medical-600/30 transition-all flex items-center gap-2 group"
            >
              <span>{t('dashboard.strategicOpportunity.cta')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1" />
            </Link>
            <Link
              to="/regulatory"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur-md border border-white/10 transition-colors flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Explore DRAP Regulations</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Primary KPI Grid (6 Cards) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">
            Macro Market Indicators
          </h2>
          <span className="text-xs text-slate-500">
            Source: PRAL Customs & Ministry of Commerce FY2024-25
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <MarketOverviewCard
            title={t('dashboard.kpi.totalMarket')}
            value={`$${(overview.total_market_size_usd / 1000000).toLocaleString()}M`}
            subtitle={t('dashboard.kpiDesc.totalMarket')}
            icon={DollarSign}
            trend={`CAGR ${overview.growth_rate}`}
            trendPositive={true}
            highlight={true}
            badgeText="Estimated Total Domestic Demand"
          />

          <MarketOverviewCard
            title={t('dashboard.kpi.importDep')}
            value={overview.import_dependency}
            subtitle={t('dashboard.kpiDesc.importDep')}
            icon={TrendingUp}
            trend="Acute Domestic Supply Gap"
            trendPositive={false}
            badgeText="Sourced via Global Sea & Air"
          />

          <MarketOverviewCard
            title={t('dashboard.kpi.cifImports')}
            value={`$${(overview.recorded_imports_cif_usd / 1000000).toLocaleString()}M`}
            subtitle={t('dashboard.kpiDesc.cifImports')}
            icon={Ship}
            trend="Sea Consignments"
            trendPositive={true}
            badgeText="Karachi & Port Qasim Ports"
          />

          <MarketOverviewCard
            title={t('dashboard.kpi.importers')}
            value={overview.total_importers.toLocaleString()}
            subtitle={t('dashboard.kpiDesc.importers')}
            icon={Users}
            badgeText="Active Commercial Importer NTNs"
          />

          <MarketOverviewCard
            title={t('dashboard.kpi.suppliers')}
            value={overview.supplier_countries}
            subtitle={t('dashboard.kpiDesc.suppliers')}
            icon={Globe}
            badgeText={`China Lead: ${overview.top_supplier_share}`}
          />

          <MarketOverviewCard
            title={t('dashboard.kpi.localMfg')}
            value={overview.local_manufacturers}
            subtitle={t('dashboard.kpiDesc.localMfg')}
            icon={Building2}
            badgeText="Producing ~33 Low-Risk Types"
          />
        </div>
      </section>

      {/* Strategic Commercial Imperative Box */}
      <section className="bg-gradient-to-r from-medical-50 to-slate-100 rounded-3xl p-8 border border-medical-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-medical-600 text-white flex items-center justify-center shadow-md">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-extrabold text-xl text-slate-900">
              {t('dashboard.strategicOpportunity.title')}
            </h3>
            <p className="text-xs text-slate-600">
              Key regulatory and commercial leverage points when expanding into Pakistan with Revive Medical Technologies
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
            <h4 className="font-bold text-sm text-medical-900">
              {t('dashboard.strategicOpportunity.point1Title')}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t('dashboard.strategicOpportunity.point1Text')}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
            <h4 className="font-bold text-sm text-emerald-800">
              {t('dashboard.strategicOpportunity.point2Title')}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t('dashboard.strategicOpportunity.point2Text')}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
            <h4 className="font-bold text-sm text-blue-900">
              {t('dashboard.strategicOpportunity.point3Title')}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t('dashboard.strategicOpportunity.point3Text')}
            </p>
          </div>
        </div>
      </section>

      {/* Preview Visualizations */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">
              {t('dashboard.categoryPreviewTitle')}
            </h3>
            <Link
              to="/imports"
              className="text-xs font-semibold text-medical-600 hover:text-medical-700 flex items-center gap-1 group"
            >
              <span>{t('dashboard.viewAll')}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform rtl:group-hover:-translate-x-0.5" />
            </Link>
          </div>
          <CategoryPieChart categories={categories} />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">
              {t('dashboard.supplierPreviewTitle')}
            </h3>
            <Link
              to="/suppliers"
              className="text-xs font-semibold text-medical-600 hover:text-medical-700 flex items-center gap-1 group"
            >
              <span>{t('dashboard.viewAll')}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform rtl:group-hover:-translate-x-0.5" />
            </Link>
          </div>
          <SupplierBarChart suppliers={suppliers} />
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
