import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ShieldCheck,
  Scale,
  Award,
  FileCheck2,
  CheckCircle,
  HelpCircle,
  Loader2,
} from 'lucide-react';
import { marketApi } from '../api/client';
import RegulatoryTable from '../components/regulatory/RegulatoryTable';
import FeeCalculator from '../components/regulatory/FeeCalculator';
import TimelineTracker from '../components/regulatory/TimelineTracker';

export const RegulatoryPage = () => {
  const { t } = useTranslation();
  const [regulatory, setRegulatory] = useState(null);
  const [referenceCountries, setReferenceCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRegulatory = async () => {
      setLoading(true);
      try {
        const [regData, refData] = await Promise.all([
          marketApi.getRegulatory(),
          marketApi.getReferenceCountries(),
        ]);
        setRegulatory(regData);
        setReferenceCountries(refData);
      } catch (err) {
        console.error('Failed to load regulatory data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRegulatory();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 text-medical-600 animate-spin" />
        <p className="text-xs font-semibold text-slate-500">{t('common.loading')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
          <ShieldCheck className="w-3.5 h-3.5" />
          DRAP Statutory Compliance (MDR 2017)
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
          {t('regulatory.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-3xl">
          {t('regulatory.subtitle')}
        </p>
      </div>

      {/* Risk Classification Tier Cards */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {t('regulatory.overviewTitle')}
          </h2>
          <p className="text-xs text-slate-500">
            {t('regulatory.overviewSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Class A */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 transition-colors shadow-2xs space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              {t('regulatory.classA')}
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t('regulatory.classADesc')}
            </p>
            <div className="pt-2 text-[11px] font-semibold text-slate-900 border-t border-slate-100">
              Statutory Fee: $25 USD
            </div>
          </div>

          {/* Class B */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 transition-colors shadow-2xs space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
              {t('regulatory.classB')}
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t('regulatory.classBDesc')}
            </p>
            <div className="pt-2 text-[11px] font-semibold text-slate-900 border-t border-slate-100">
              Statutory Fee: $125 USD
            </div>
          </div>

          {/* Class C */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 transition-colors shadow-2xs space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
              {t('regulatory.classC')}
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t('regulatory.classCDesc')}
            </p>
            <div className="pt-2 text-[11px] font-semibold text-slate-900 border-t border-slate-100">
              Statutory Fee: $250 USD
            </div>
          </div>

          {/* Class D */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-rose-300 transition-colors shadow-2xs space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
              {t('regulatory.classD')}
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t('regulatory.classDDesc')}
            </p>
            <div className="pt-2 text-[11px] font-semibold text-slate-900 border-t border-slate-100">
              Statutory Fee: $250 USD
            </div>
          </div>
        </div>
      </div>

      {/* Fee Calculator Component */}
      <FeeCalculator fees={regulatory?.registration_fees_usd} />

      {/* Rule 67 Reference Countries Table */}
      <RegulatoryTable referenceCountries={referenceCountries} />

      {/* Digital Milestones Timeline */}
      <TimelineTracker />

      {/* Legal Mandate: Authorized Representative Callout */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-medical-600 flex items-center justify-center text-white shadow-md">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-white">
              Statutory Mandate: Appointment of Local Authorized Representative
            </h3>
            <p className="text-xs text-slate-400">
              DRAP Medical Devices Rules, 2017 (Rules 3 through 12)
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Foreign medical device manufacturers without a physical legal establishment in Pakistan cannot hold marketing registrations directly. Under Pakistani law, foreign entities must appoint an in-country Authorized Representative holding a valid DRAP Establishment License (Form-6 for import/distribution or Form-7).
        </p>

        <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>Turnkey Form-6/7 Establishment Representation</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>DRAP Electronic Portal Management (e-Services)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>PSW Digital Import Clearance Verification</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegulatoryPage;
