import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Globe2,
  Award,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Loader2,
  Layers,
} from 'lucide-react';
import { marketApi } from '../api/client';
import SupplierBarChart from '../components/charts/SupplierBarChart';

export const SuppliersPage = () => {
  const { t } = useTranslation();
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSuppliers = async () => {
      setLoading(true);
      try {
        const data = await marketApi.getSuppliers();
        setSuppliers(data);
      } catch (err) {
        console.error('Failed to load suppliers:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSuppliers();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 text-medical-600 animate-spin" />
        <p className="text-xs font-semibold text-slate-500">{t('common.loading')}</p>
      </div>
    );
  }

  const supplierProfiles = [
    {
      country: 'China',
      rank: 1,
      share: '40.7%',
      verified: true,
      strengths: t('suppliers.chinaStrengths'),
      channel: 'Sea Freight (Karachi/Qasim) & Overland CPEC',
    },
    {
      country: 'Japan',
      rank: 2,
      share: 'Rank #2 (~11-13%)',
      verified: false,
      strengths: t('suppliers.japanStrengths'),
      channel: 'Maritime high-value medical electronics',
    },
    {
      country: 'Malaysia',
      rank: 3,
      share: 'Rank #3 (~8-10%)',
      verified: false,
      strengths: t('suppliers.malaysiaStrengths'),
      channel: 'Direct ASEAN maritime freight',
    },
    {
      country: 'Germany',
      rank: 4,
      share: 'Rank #4 (~7-9%)',
      verified: false,
      strengths: t('suppliers.germanyStrengths'),
      channel: 'EU maritime & Lufthansa air cargo',
    },
    {
      country: 'USA',
      rank: 5,
      share: 'Rank #5 (~5-7%)',
      verified: false,
      strengths: t('suppliers.usaStrengths'),
      channel: 'High-value air freight & cold-chain cargo',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-medical-50 text-medical-700 border border-medical-200">
          <Globe2 className="w-3.5 h-3.5" />
          Global Supply Chain Intelligence
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
          {t('suppliers.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-3xl">
          {t('suppliers.subtitle')}
        </p>
      </div>

      {/* Bar Chart Component */}
      <SupplierBarChart suppliers={suppliers} />

      {/* Profiles & Audit Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-200/80 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-base text-slate-900">
              Top 5 Supplying Nations Audit Matrix
            </h3>
            <p className="text-xs text-slate-500">
              Correlating customs trade records, product specializations, and verification confidence
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
            68 Total Supplying Nations
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-6">{t('suppliers.countryRank')}</th>
                <th className="py-3.5 px-6">{t('suppliers.country')}</th>
                <th className="py-3.5 px-6">{t('suppliers.share')}</th>
                <th className="py-3.5 px-6">{t('suppliers.primaryStrengths')}</th>
                <th className="py-3.5 px-6">Logistics Channel</th>
                <th className="py-3.5 px-6 text-right">{t('suppliers.status')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {supplierProfiles.map((prof) => (
                <tr key={prof.country} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-400">
                    #{prof.rank}
                  </td>
                  <td className="py-4 px-6 font-extrabold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-medical-600" />
                    <span>{prof.country}</span>
                  </td>
                  <td className="py-4 px-6 font-bold text-medical-700">
                    {prof.share}
                  </td>
                  <td className="py-4 px-6 text-slate-600 font-medium">
                    {prof.strengths}
                  </td>
                  <td className="py-4 px-6 text-slate-500 text-[11px]">
                    {prof.channel}
                  </td>
                  <td className="py-4 px-6 text-right">
                    {prof.verified ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" />
                        Customs Confirmed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200">
                        <Clock className="w-3 h-3" />
                        Rank Verified
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SuppliersPage;
