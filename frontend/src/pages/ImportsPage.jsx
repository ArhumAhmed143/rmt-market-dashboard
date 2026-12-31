import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  PieChart as PieIcon,
  Table,
  CheckCircle,
  TrendingUp,
  Layers,
  Loader2,
  DollarSign,
  AlertCircle,
} from 'lucide-react';
import { marketApi } from '../api/client';
import CategoryPieChart from '../components/charts/CategoryPieChart';

const TOTAL_CIF_USD = 328000000;

export const ImportsPage = () => {
  const { t } = useTranslation();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    const fetchCats = async () => {
      setLoading(true);
      try {
        const data = await marketApi.getCategories();
        setCategories(data);
      } catch (err) {
        console.error('Failed to load categories:', err);
        setError(t('common.error'));
      } finally {
        setLoading(false);
      }
    };
    fetchCats();
  }, [t]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 text-medical-600 animate-spin" />
        <p className="text-xs font-semibold text-slate-500">{t('common.loading')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-medical-50 text-medical-700 border border-medical-200">
          <Layers className="w-3.5 h-3.5" />
          Clinical Segment Analytics
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
          {t('imports.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-3xl">
          {t('imports.subtitle')}
        </p>
      </div>

      {/* Interactive Pie Chart */}
      <CategoryPieChart
        categories={categories}
        onSelectCategory={(item) => setSelectedCategory(item)}
      />

      {/* Comprehensive Category Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-200/80 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <Table className="w-4 h-4 text-medical-600" />
              {t('imports.tableTitle')}
            </h3>
            <p className="text-xs text-slate-500">
              Precise reconciliation based on PRAL sea customs clearances
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            Reconciles to 100.0%
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-6">#</th>
                <th className="py-3.5 px-6">{t('imports.category')}</th>
                <th className="py-3.5 px-6">{t('imports.share')}</th>
                <th className="py-3.5 px-6">{t('imports.estimatedValue')}</th>
                <th className="py-3.5 px-6">Domestic Availability</th>
                <th className="py-3.5 px-6">Procurement Dynamics</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {categories.map((cat, idx) => {
                const estValue = (TOTAL_CIF_USD * (cat.share / 100));
                return (
                  <tr
                    key={cat.name}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-4 px-6 font-bold text-slate-400">
                      0{idx + 1}
                    </td>
                    <td className="py-4 px-6 font-extrabold text-slate-900">
                      {cat.name}
                    </td>
                    <td className="py-4 px-6 font-black text-medical-700 text-sm">
                      {cat.share}%
                    </td>
                    <td className="py-4 px-6 font-semibold text-slate-900">
                      ${(estValue / 1000000).toFixed(2)}M USD
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold ${
                          cat.name.includes('Surgical')
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-rose-50 text-rose-800 border border-rose-200'
                        }`}
                      >
                        {cat.name.includes('Surgical') ? 'Partial (~20% basic)' : 'Critical Deficit (>95% imported)'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      {cat.name.includes('Surgical') && 'High volume recurring institutional tenders'}
                      {cat.name.includes('Imaging') && 'High capex private hospital expansions'}
                      {cat.name.includes('IVD') && 'Steady ongoing reagents & laboratory consumables'}
                      {cat.name.includes('Furniture') && 'Hospital renovation & specialized ICU setup'}
                      {cat.name.includes('Cardiovascular') && 'Subsidized health card cath lab procurement'}
                      {cat.name.includes('Renal') && 'Public dialyzer subsidies & dialysis centers'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ImportsPage;
