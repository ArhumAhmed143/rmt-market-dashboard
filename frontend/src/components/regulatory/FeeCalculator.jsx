import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calculator, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

const CLASS_DETAILS = {
  'Class A': {
    risk: 'Low Risk',
    color: 'emerald',
    usd: 25,
    pkr: 'PKR 7,000',
    description: 'Non-invasive, single-use, basic therapeutic & diagnostic tools',
    examples: ['Surgical dressings', 'Scalpels', 'Examination gloves', 'Tongue depressors'],
  },
  'Class B': {
    risk: 'Low-to-Moderate Risk',
    color: 'blue',
    usd: 125,
    pkr: 'PKR 35,000',
    description: 'Invasive (transient/short-term), standard diagnostic equipment & reagents',
    examples: ['Hypodermic needles', 'Suction equipment', 'IV cannula', 'Standard IVD tests'],
  },
  'Class C': {
    risk: 'Moderate-to-High Risk',
    color: 'amber',
    usd: 250,
    pkr: 'PKR 70,000',
    description: 'Active therapeutic & life-supporting machinery, surgical implants',
    examples: ['Electrosurgical units', 'Ventilators', 'Infusion pumps', 'Bone screws & plates'],
  },
  'Class D': {
    risk: 'Highest Risk',
    color: 'rose',
    usd: 250,
    pkr: 'PKR 70,000',
    description: 'Implantable cardiovascular, central nervous system, and life-critical devices',
    examples: ['Coronary drug-eluting stents', 'Implantable pacemakers', 'Prosthetic heart valves'],
  },
};

export const FeeCalculator = ({ fees = { 'Class A': 25, 'Class B': 125, 'Class C': 250, 'Class D': 250 } }) => {
  const { t } = useTranslation();
  const [selectedClass, setSelectedClass] = useState('Class C');
  const [productCount, setProductCount] = useState(1);

  const current = CLASS_DETAILS[selectedClass] || CLASS_DETAILS['Class C'];
  const unitFee = fees[selectedClass] || current.usd;
  const totalUsd = unitFee * productCount;
  const totalPkr = (totalUsd * 280).toLocaleString();

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-medical-600" />
            {t('regulatory.feeScheduleTitle')}
          </h3>
          <p className="text-xs text-slate-500">
            {t('regulatory.calculatorDesc')}
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
          <Clock className="w-3.5 h-3.5 text-medical-600" />
          5-Year Statutory Validity Term
        </div>
      </div>

      {/* Class Selection Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.keys(CLASS_DETAILS).map((className) => {
          const isSelected = selectedClass === className;
          return (
            <button
              key={className}
              onClick={() => setSelectedClass(className)}
              className={`p-4 rounded-xl border text-left transition-all duration-200 ${
                isSelected
                  ? 'border-medical-600 bg-medical-50/70 shadow-sm ring-2 ring-medical-500/20'
                  : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50/60'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-extrabold text-sm text-slate-900">
                  {className}
                </span>
                {isSelected && (
                  <CheckCircle2 className="w-4 h-4 text-medical-600" />
                )}
              </div>
              <p className="text-[11px] font-medium text-slate-500">
                {CLASS_DETAILS[className].risk}
              </p>
              <p className="text-xs font-black text-medical-700 mt-2">
                ${fees[className] || CLASS_DETAILS[className].usd} USD
              </p>
            </button>
          );
        })}
      </div>

      {/* Calculator Body */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-slate-50 rounded-xl p-5 border border-slate-200/80 items-center">
        <div className="md:col-span-7 space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-700">
                Number of Device Models / Families:
              </label>
              <span className="text-sm font-black text-medical-700 bg-white px-3 py-1 rounded-md border border-slate-200 shadow-2xs">
                {productCount} {productCount === 1 ? 'Family' : 'Families'}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              value={productCount}
              onChange={(e) => setProductCount(parseInt(e.target.value))}
              className="w-full accent-medical-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          <div className="space-y-1.5 text-xs text-slate-600">
            <p className="font-semibold text-slate-800">
              Scope of {selectedClass}:
            </p>
            <p className="leading-relaxed">{current.description}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {current.examples.map((ex) => (
                <span
                  key={ex}
                  className="px-2 py-0.5 rounded bg-white text-slate-600 border border-slate-200 text-[10px] font-medium"
                >
                  {ex}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Total Cost Display */}
        <div className="md:col-span-5 bg-white p-5 rounded-xl border border-slate-200 shadow-xs text-center space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Total DRAP Statutory Fee
          </p>
          <div className="text-3xl font-black text-slate-900">
            ${totalUsd.toLocaleString()} <span className="text-sm font-semibold text-slate-500">USD</span>
          </div>
          <p className="text-xs font-semibold text-emerald-600">
            ≈ PKR {totalPkr} (5-Year Term)
          </p>
          <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-100 flex items-center justify-center gap-1">
            <AlertCircle className="w-3 h-3 text-slate-400" />
            <span>Exchange baseline: ~PKR 280/USD</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeeCalculator;
