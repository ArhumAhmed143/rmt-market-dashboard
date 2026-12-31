import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Lock,
  Unlock,
  Download,
  Search,
  Calendar,
  Building,
  Mail,
  User,
  ShieldCheck,
  AlertCircle,
  FileSpreadsheet,
  CheckCircle,
  RefreshCw,
} from 'lucide-react';
import { marketApi } from '../api/client';

export const AdminPage = () => {
  const { t } = useTranslation();
  const [passcode, setPasscode] = useState(
    sessionStorage.getItem('rmt_admin_passcode') || ''
  );
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchInquiries = async (authCode) => {
    setLoading(true);
    setAuthError('');
    try {
      const data = await marketApi.getInquiries(authCode);
      setInquiries(data);
      setIsAuthenticated(true);
      sessionStorage.setItem('rmt_admin_passcode', authCode);
    } catch (err) {
      setIsAuthenticated(false);
      setAuthError(t('admin.invalidPasscode'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (passcode) {
      fetchInquiries(passcode);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!passcode) {
      setAuthError('Please enter the admin passcode.');
      return;
    }
    fetchInquiries(passcode);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('rmt_admin_passcode');
    setIsAuthenticated(false);
    setPasscode('');
    setInquiries([]);
  };

  const exportCSV = () => {
    if (!inquiries.length) return;
    const headers = ['Date', 'Name', 'Email', 'Company', 'Country', 'Interest', 'Requirement', 'Status'];
    const rows = inquiries.map((inq) => [
      `"${new Date(inq.createdAt || inq.timestamp).toLocaleString()}"`,
      `"${(inq.name || '').replace(/"/g, '""')}"`,
      `"${(inq.email || '').replace(/"/g, '""')}"`,
      `"${(inq.company || '').replace(/"/g, '""')}"`,
      `"${(inq.country || '').replace(/"/g, '""')}"`,
      `"${(inq.interest || '').replace(/"/g, '""')}"`,
      `"${(inq.requirement || '').replace(/"/g, '""')}"`,
      `"${inq.status || 'new'}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `RMT_Client_Inquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportJSON = () => {
    if (!inquiries.length) return;
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(inquiries, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `RMT_Client_Inquiries_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const filteredInquiries = inquiries.filter((inq) => {
    const text = `${inq.name || ''} ${inq.email || ''} ${inq.company || ''} ${inq.country || ''} ${inq.requirement || ''}`.toLowerCase();
    return text.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-900 text-white">
          <Lock className="w-3.5 h-3.5 text-medical-400" />
          RMT Lead Management Portal
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
          {t('admin.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-3xl">
          {t('admin.subtitle')}
        </p>
      </div>

      {!isAuthenticated ? (
        /* Passcode Challenge Screen */
        <div className="max-w-md mx-auto my-12 bg-white rounded-3xl border border-slate-200 p-8 shadow-md text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-medical-50 text-medical-600 flex items-center justify-center mx-auto shadow-inner">
            <Lock className="w-7 h-7" />
          </div>

          <div>
            <h3 className="font-extrabold text-xl text-slate-900">
              {t('admin.passcodePrompt')}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Restricted area for authorized RMT business development staff
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center justify-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder={t('admin.passcodePlaceholder')}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-center font-mono text-sm tracking-wider focus:outline-none focus:ring-2 focus:ring-medical-500/20 focus:border-medical-500 shadow-2xs"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-medical-600 hover:bg-medical-700 text-white font-bold text-xs shadow-md shadow-medical-600/20 transition-all flex items-center justify-center gap-2"
            >
              <Unlock className="w-4 h-4" />
              <span>{loading ? 'Verifying...' : t('admin.unlock')}</span>
            </button>
          </form>

          <p className="text-[11px] text-slate-400">
            Default local passcode: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 font-mono">rmtadmin2026</code>
          </p>
        </div>
      ) : (
        /* Authenticated Inquiry Management Console */
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-medical-50 text-medical-600 flex items-center justify-center font-bold text-sm">
                {inquiries.length}
              </span>
              <div>
                <h4 className="font-extrabold text-sm text-slate-900">
                  {t('admin.totalLeads')}
                </h4>
                <p className="text-xs text-slate-500">
                  {filteredInquiries.length} of {inquiries.length} match search
                </p>
              </div>
            </div>

            {/* Actions & Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search name, company, email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-medical-500/20 shadow-2xs"
                />
              </div>

              <button
                onClick={() => fetchInquiries(passcode)}
                title="Refresh leads"
                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-medical-600' : ''}`} />
              </button>

              <button
                onClick={exportCSV}
                className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold hover:bg-emerald-100 flex items-center gap-1.5 transition-colors"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>{t('admin.exportCsv')}</span>
              </button>

              <button
                onClick={exportJSON}
                className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold hover:bg-slate-200 flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t('admin.exportJson')}</span>
              </button>

              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-lg border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Leads Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3.5 px-5">{t('admin.table.date')}</th>
                    <th className="py-3.5 px-5">{t('admin.table.name')}</th>
                    <th className="py-3.5 px-5">{t('admin.table.company')}</th>
                    <th className="py-3.5 px-5">{t('admin.table.interest')}</th>
                    <th className="py-3.5 px-5">{t('admin.table.requirement')}</th>
                    <th className="py-3.5 px-5 text-right">{t('admin.table.status')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredInquiries.map((inq, idx) => (
                    <tr key={inq._id || inq.id || idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-5 text-slate-500 text-[11px] whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>{new Date(inq.createdAt || inq.timestamp).toLocaleDateString()}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-5 font-bold text-slate-900">
                        <div>{inq.name}</div>
                        <div className="text-[11px] text-slate-400 font-normal">{inq.email}</div>
                      </td>
                      <td className="py-3.5 px-5 font-semibold text-slate-800">
                        <div>{inq.company}</div>
                        {inq.country && (
                          <div className="text-[10px] text-medical-600 font-medium">{inq.country}</div>
                        )}
                      </td>
                      <td className="py-3.5 px-5">
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-medical-50 text-medical-700 border border-medical-200">
                          {inq.interest || 'general'}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 max-w-xs text-slate-600 truncate" title={inq.requirement}>
                        {inq.requirement}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle className="w-3 h-3" />
                          {inq.status || 'new'}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredInquiries.length === 0 && (
                    <tr>
                      <td colSpan="6" className="py-12 text-center text-slate-400">
                        {inquiries.length === 0 ? t('admin.noLeads') : 'No matching inquiries found.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
