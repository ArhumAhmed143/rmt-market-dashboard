import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, ShieldCheck, CheckCircle2, Globe2 } from 'lucide-react';

const COUNTRY_AUTHORITIES = {
  USA: { authority: 'US FDA', scope: '510(k), PMA, De Novo' },
  Japan: { authority: 'MHLW / PMDA', scope: 'Shonin, Ninsho certification' },
  Australia: { authority: 'TGA', scope: 'ARTG Inclusion Certificate' },
  Canada: { authority: 'Health Canada', scope: 'Medical Device Licence (MDL)' },
  Austria: { authority: 'EU Notified Body / BASG', scope: 'CE Mark (EU MDR 2017/745)' },
  Belgium: { authority: 'EU Notified Body / FAMHP', scope: 'CE Mark (EU MDR 2017/745)' },
  Denmark: { authority: 'EU Notified Body / DKMA', scope: 'CE Mark (EU MDR 2017/745)' },
  France: { authority: 'EU Notified Body / ANSM', scope: 'CE Mark (EU MDR 2017/745)' },
  Germany: { authority: 'EU Notified Body / BfArM', scope: 'CE Mark (EU MDR 2017/745)' },
  Ireland: { authority: 'EU Notified Body / HPRA', scope: 'CE Mark (EU MDR 2017/745)' },
  Italy: { authority: 'EU Notified Body / MinSal', scope: 'CE Mark (EU MDR 2017/745)' },
  Netherlands: { authority: 'EU Notified Body / IGJ', scope: 'CE Mark (EU MDR 2017/745)' },
  Norway: { authority: 'NoMA / EU EEA Notified Body', scope: 'CE Mark (EU MDR)' },
  Spain: { authority: 'EU Notified Body / AEMPS', scope: 'CE Mark (EU MDR 2017/745)' },
  Sweden: { authority: 'EU Notified Body / MPA', scope: 'CE Mark (EU MDR 2017/745)' },
  Switzerland: { authority: 'Swissmedic', scope: 'Swiss MD Authorization' },
  UK: { authority: 'MHRA', scope: 'UKCA / CE Mark Recognition' },
};

export const RegulatoryTable = ({ referenceCountries = [] }) => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = referenceCountries.filter((c) => {
    const meta = COUNTRY_AUTHORITIES[c] || {};
    const text = `${c} ${meta.authority || ''} ${meta.scope || ''}`.toLowerCase();
    return text.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      {/* Header & Search */}
      <div className="p-6 border-b border-slate-200/80 bg-slate-50/50">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              {t('regulatory.rule67Title')}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {t('regulatory.rule67Subtitle')}
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={t('regulatory.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-medical-500/20 focus:border-medical-500 shadow-2xs"
            />
          </div>
        </div>

        {/* Rule 15 Inspection Waiver Banner */}
        <div className="mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-xs text-emerald-900 space-y-0.5">
            <p className="font-bold">{t('regulatory.benefitTitle')}</p>
            <p className="leading-relaxed opacity-90">{t('regulatory.benefitText')}</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
            <tr>
              <th className="py-3 px-6">Jurisdiction / Country</th>
              <th className="py-3 px-6">Recognized Regulatory Authority</th>
              <th className="py-3 px-6">Eligible Clearance Type</th>
              <th className="py-3 px-6 text-center">DRAP Foreign Inspection</th>
              <th className="py-3 px-6 text-right">Pathway Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {filtered.map((country) => {
              const meta = COUNTRY_AUTHORITIES[country] || {
                authority: 'National Competent Authority',
                scope: 'Marketing Clearance',
              };
              return (
                <tr
                  key={country}
                  className="hover:bg-slate-50/80 transition-colors duration-150"
                >
                  <td className="py-3.5 px-6 font-bold text-slate-900 flex items-center gap-2.5">
                    <Globe2 className="w-4 h-4 text-medical-600 shrink-0" />
                    <span>{country}</span>
                  </td>
                  <td className="py-3.5 px-6 font-medium text-slate-800">
                    {meta.authority}
                  </td>
                  <td className="py-3.5 px-6 text-slate-600">
                    {meta.scope}
                  </td>
                  <td className="py-3.5 px-6 text-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3" />
                      Waived (Rule 15)
                    </span>
                  </td>
                  <td className="py-3.5 px-6 text-right">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-medical-50 text-medical-700 border border-medical-200">
                      Rule 67 Recognized
                    </span>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="5" className="py-8 text-center text-slate-400">
                  No reference country found matching "{searchTerm}".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RegulatoryTable;
