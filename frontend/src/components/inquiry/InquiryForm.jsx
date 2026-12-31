import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Award,
  Lock,
  Zap,
} from 'lucide-react';
import { marketApi } from '../../api/client';

export const InquiryForm = ({ onInquirySuccess }) => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    country: '',
    interest: 'regulatory_advisory',
    requirement: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const res = await marketApi.submitInquiry(formData);
      setSuccessMessage(res.message || t('inquiry.successMsg'));
      setFormData({
        name: '',
        email: '',
        company: '',
        country: '',
        interest: 'regulatory_advisory',
        requirement: '',
      });
      if (onInquirySuccess) onInquirySuccess(res.data);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        'Unable to submit inquiry at this time. Please check your connection or contact advisory@revivemedtech.com directly.';
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="font-extrabold text-xl text-slate-900 flex items-center gap-2">
          <Send className="w-5 h-5 text-medical-600" />
          {t('inquiry.formTitle')}
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          {t('inquiry.subtitle')}
        </p>
      </div>

      {successMessage ? (
        <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h4 className="font-extrabold text-lg text-emerald-950">
            Inquiry Successfully Submitted
          </h4>
          <p className="text-xs text-emerald-800 leading-relaxed max-w-md mx-auto">
            {successMessage}
          </p>
          <button
            onClick={() => setSuccessMessage('')}
            className="mt-2 px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors"
          >
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMessage && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                {t('inquiry.fullName')} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Dr. Michael Vance / Sarah Khan"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-medical-500/20 focus:border-medical-500 shadow-2xs"
              />
            </div>

            {/* Email */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                {t('inquiry.email')} <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="name@company.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-medical-500/20 focus:border-medical-500 shadow-2xs"
              />
            </div>

            {/* Company */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                {t('inquiry.company')} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="company"
                required
                value={formData.company}
                onChange={handleChange}
                placeholder="Medtronic / Stryker / Siemens Healthineers / Local Distributor"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-medical-500/20 focus:border-medical-500 shadow-2xs"
              />
            </div>

            {/* Country */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                {t('inquiry.country')}
              </label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="United States / Germany / Japan / Pakistan"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-medical-500/20 focus:border-medical-500 shadow-2xs"
              />
            </div>
          </div>

          {/* Interest */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">
              {t('inquiry.interestArea')}
            </label>
            <select
              name="interest"
              value={formData.interest}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-medical-500/20 focus:border-medical-500 shadow-2xs"
            >
              <option value="regulatory_advisory">
                {t('inquiry.interestOptions.regulatory_advisory')}
              </option>
              <option value="authorized_rep">
                {t('inquiry.interestOptions.authorized_rep')}
              </option>
              <option value="contract_mfg">
                {t('inquiry.interestOptions.contract_mfg')}
              </option>
              <option value="market_entry">
                {t('inquiry.interestOptions.market_entry')}
              </option>
              <option value="general">
                {t('inquiry.interestOptions.general')}
              </option>
            </select>
          </div>

          {/* Requirement */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">
              {t('inquiry.requirement')} <span className="text-rose-500">*</span>
            </label>
            <textarea
              name="requirement"
              rows={4}
              required
              value={formData.requirement}
              onChange={handleChange}
              placeholder={t('inquiry.requirementPlaceholder')}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-medical-500/20 focus:border-medical-500 shadow-2xs resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 rounded-xl bg-medical-600 hover:bg-medical-700 disabled:bg-medical-400 text-white font-bold text-sm shadow-md shadow-medical-600/20 transition-all flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span>{t('inquiry.submitting')}</span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>{t('inquiry.submit')}</span>
              </>
            )}
          </button>
        </form>
      )}

      {/* Trust Badges */}
      <div className="pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col items-center justify-center gap-1">
          <Award className="w-4 h-4 text-medical-600" />
          <span className="text-[10px] font-semibold text-slate-700">
            {t('inquiry.trustBadges.badge1')}
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col items-center justify-center gap-1">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span className="text-[10px] font-semibold text-slate-700">
            {t('inquiry.trustBadges.badge2')}
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col items-center justify-center gap-1">
          <Zap className="w-4 h-4 text-amber-600" />
          <span className="text-[10px] font-semibold text-slate-700">
            {t('inquiry.trustBadges.badge3')}
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col items-center justify-center gap-1">
          <Lock className="w-4 h-4 text-purple-600" />
          <span className="text-[10px] font-semibold text-slate-700">
            {t('inquiry.trustBadges.badge4')}
          </span>
        </div>
      </div>
    </div>
  );
};

export default InquiryForm;
