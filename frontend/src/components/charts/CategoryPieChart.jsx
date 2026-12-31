import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Info, Sparkles } from 'lucide-react';

const COLORS = [
  '#0A66C2', // Surgical & General Disposables (Primary Medical Blue)
  '#0EA5E9', // Imaging & Medical Equipment (Sky Blue)
  '#10B981', // IVD & Laboratory (Emerald)
  '#F59E0B', // Hospital Furniture & Mobility (Amber)
  '#8B5CF6', // Cardiovascular (Purple)
  '#EC4899', // Renal & Dialysis (Pink/Rose)
];

const TOTAL_CIF_USD = 328000000;

export const CategoryPieChart = ({ categories = [], onSelectCategory }) => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);

  const data = categories.map((cat, idx) => ({
    name: cat.name,
    share: cat.share,
    value: cat.share,
    cifUsd: (TOTAL_CIF_USD * (cat.share / 100)),
    color: COLORS[idx % COLORS.length],
  }));

  const activeCategory = data[activeIndex] || data[0];

  const handlePieClick = (entry, index) => {
    setActiveIndex(index);
    if (onSelectCategory) {
      onSelectCategory(entry);
    }
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 text-xs space-y-1">
          <p className="font-bold text-sm text-slate-100">{item.name}</p>
          <div className="flex items-center gap-2 pt-1">
            <span className="text-medical-300 font-semibold text-base">
              {item.share}%
            </span>
            <span className="text-slate-400">of sea imports</span>
          </div>
          <p className="text-slate-300">
            Est. CIF Value:{' '}
            <strong className="text-emerald-400">
              ${(item.cifUsd / 1000000).toFixed(1)}M USD
            </strong>
          </p>
          <p className="text-[10px] text-slate-400 italic">Click for drill-down</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-medical-600" />
            {t('imports.chartTitle')}
          </h3>
          <p className="text-xs text-slate-500">
            Click any segment or legend item to view sector specifics
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-medical-50 text-medical-700 border border-medical-200">
          Total: 100.0% ($328M CIF Baseline)
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Chart View */}
        <div className="lg:col-span-7 h-72 sm:h-80 relative flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={105}
                paddingAngle={3}
                dataKey="value"
                onClick={handlePieClick}
                cursor="pointer"
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                    stroke={index === activeIndex ? '#1e293b' : '#ffffff'}
                    strokeWidth={index === activeIndex ? 3 : 1}
                    className="transition-all duration-200 hover:opacity-85"
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Donut Badge */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">
              Selected
            </span>
            <span className="text-2xl font-black text-slate-900">
              {activeCategory?.share}%
            </span>
            <span className="text-[11px] text-medical-600 font-bold truncate max-w-[120px] text-center px-1">
              {activeCategory?.name}
            </span>
          </div>
        </div>

        {/* Drill-down Card */}
        <div className="lg:col-span-5 bg-slate-50 rounded-xl p-5 border border-slate-200/80 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Category Focus
            </span>
            <span
              className="w-3.5 h-3.5 rounded-full"
              style={{ backgroundColor: activeCategory?.color }}
            />
          </div>

          <div>
            <h4 className="font-extrabold text-base text-slate-900">
              {activeCategory?.name}
            </h4>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-black text-medical-600">
                {activeCategory?.share}%
              </span>
              <span className="text-xs text-slate-500">of recorded sea imports</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Est. Sea-Port CIF:</span>
              <span className="font-bold text-slate-900">
                ${((TOTAL_CIF_USD * (activeCategory?.share || 0)) / 100000000).toFixed(2)} Hundred M (${((TOTAL_CIF_USD * (activeCategory?.share || 0)) / 1000000).toFixed(1)}M)
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Domestic Capacity:</span>
              <span className="font-semibold text-amber-600">
                {activeCategory?.name.includes('Surgical') ? 'Moderate (consumables)' : 'Negligible / <5%'}
              </span>
            </div>
          </div>

          <div className="text-xs text-slate-600 bg-white p-3 rounded-lg border border-slate-200/60 leading-relaxed flex items-start gap-2">
            <Info className="w-4 h-4 text-medical-600 shrink-0 mt-0.5" />
            <span>
              {activeCategory?.name === 'Surgical & General Disposables' && t('imports.drilldown.surgicalDesc')}
              {activeCategory?.name === 'Imaging & Medical Equipment' && t('imports.drilldown.imagingDesc')}
              {activeCategory?.name === 'IVD & Laboratory' && t('imports.drilldown.ivdDesc')}
              {activeCategory?.name === 'Hospital Furniture & Mobility' && t('imports.drilldown.furnitureDesc')}
              {activeCategory?.name === 'Cardiovascular' && t('imports.drilldown.cardioDesc')}
              {activeCategory?.name === 'Renal & Dialysis' && t('imports.drilldown.renalDesc')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPieChart;
