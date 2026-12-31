import React from 'react';
import { useTranslation } from 'react-i18next';
import { Send, MapPin, Mail, Phone, Clock, ShieldCheck, Award } from 'lucide-react';
import InquiryForm from '../components/inquiry/InquiryForm';

export const InquiryPage = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-medical-50 text-medical-700 border border-medical-200">
          <Send className="w-3.5 h-3.5" />
          Advisory & Market Entry Consultation
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
          {t('inquiry.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-3xl">
          {t('inquiry.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form */}
        <div className="lg:col-span-8">
          <InquiryForm />
        </div>

        {/* Right Column: Office & Advisory Credentials */}
        <div className="lg:col-span-4 space-y-6">
          {/* Office Locations */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 border-b border-slate-100 pb-3">
              Corporate Headquarters
            </h3>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <span className="font-bold text-slate-800 flex items-center gap-1.5 text-medical-700">
                  <MapPin className="w-4 h-4" /> United States HQ
                </span>
                <p className="text-slate-600 pl-5">
                  Revive Medical Technologies Inc.<br />
                  Houston Medical Center Corridor<br />
                  Houston, Texas, United States
                </p>
                <p className="text-slate-500 pl-5 flex items-center gap-1 pt-0.5">
                  <Phone className="w-3 h-3" /> +1 (713) 555-0199
                </p>
              </div>

              <div className="space-y-1 pt-3 border-t border-slate-100">
                <span className="font-bold text-slate-800 flex items-center gap-1.5 text-medical-700">
                  <MapPin className="w-4 h-4" /> Pakistan Operations & Regulatory
                </span>
                <p className="text-slate-600 pl-5">
                  Revive Medical Technologies (Pvt) Ltd.<br />
                  Gulberg III Commercial Area<br />
                  Lahore, Punjab, Pakistan
                </p>
                <p className="text-slate-500 pl-5 flex items-center gap-1 pt-0.5">
                  <Phone className="w-3 h-3" /> +92 (42) 3575-0199
                </p>
              </div>

              <div className="space-y-1 pt-3 border-t border-slate-100">
                <span className="font-bold text-slate-800 flex items-center gap-1.5 text-medical-700">
                  <Mail className="w-4 h-4" /> Direct Electronic Advisory
                </span>
                <p className="text-slate-600 pl-5 font-mono">
                  advisory@revivemedtech.com
                </p>
              </div>
            </div>
          </div>

          {/* Response SLA Card */}
          <div className="bg-medical-50/80 rounded-2xl border border-medical-200/90 p-5 space-y-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-medical-700" />
              <h4 className="font-bold text-xs uppercase tracking-wide text-medical-950">
                Consultation Response SLA
              </h4>
            </div>
            <p className="text-xs text-medical-900 leading-relaxed">
              Inquiries from medical device manufacturers receive a confidential technical response and pre-assessment from our principal regulatory team within 24 business hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InquiryPage;
