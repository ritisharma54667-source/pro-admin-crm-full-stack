/**
 * FILE: src/components/settings/CompanySettings.jsx
 * PURPOSE: Edit company name, website, industry, size, currency, fiscal year
 */
import React from 'react';
import { useSettingsStore } from '@/store/settingsStore';
import { useUIStore } from '@/store/uiStore';

const inputCls = 'w-full px-3 py-2.5 bg-slate-elevated border border-slate-border text-slate-text text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-accent placeholder-slate-faint transition-colors';
const labelCls = 'block text-sm font-medium text-slate-text mb-2';
const selCls = inputCls + ' appearance-none cursor-pointer';

export function CompanySettings() {
  const { company, companySaving, updateCompanyField, saveCompany } = useSettingsStore();
  const { addToast } = useUIStore();

  const handleSave = async () => {
    const result = await saveCompany();
    if (result.success) addToast({ type: 'success', message: 'Company settings saved!', duration: 3000 });
  };

  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-6">
      <h2 className="text-lg font-bold text-slate-text mb-1">Company Settings</h2>
      <p className="text-sm text-slate-muted mb-6">Manage your organization details and preferences.</p>

      {/* Company Logo */}
      <div className="flex items-center gap-5 mb-8 pb-6 border-b border-slate-border">
        <div className="w-20 h-20 bg-blue-accent rounded-2xl flex items-center justify-center shadow-lg shadow-blue-accent/20">
          <span className="text-white font-bold text-4xl">{company.logo}</span>
        </div>
        <div>
          <p className="text-base font-semibold text-slate-text">{company.name}</p>
          <p className="text-sm text-slate-muted">{company.industry} · {company.size}</p>
          <button className="text-xs text-blue-accent hover:text-blue-light mt-1 transition-colors">
            Upload logo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="sm:col-span-2">
          <label className={labelCls}>Company Name</label>
          <input value={company.name} onChange={e => updateCompanyField('name', e.target.value)} className={inputCls} placeholder="ProCRM Inc." />
        </div>
        <div>
          <label className={labelCls}>Website</label>
          <input value={company.website} onChange={e => updateCompanyField('website', e.target.value)} className={inputCls} placeholder="https://yourcompany.com" />
        </div>
        <div>
          <label className={labelCls}>Industry</label>
          <select value={company.industry} onChange={e => updateCompanyField('industry', e.target.value)} className={selCls}>
            {['Software', 'Finance', 'Healthcare', 'Retail', 'Manufacturing', 'Education', 'Real Estate', 'Other'].map(i => <option key={i}>{i}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Company Size</label>
          <select value={company.size} onChange={e => updateCompanyField('size', e.target.value)} className={selCls}>
            {['1-10 employees', '11-50 employees', '51-200 employees', '201-500 employees', '500+ employees'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Country</label>
          <select value={company.country} onChange={e => updateCompanyField('country', e.target.value)} className={selCls}>
            {['India', 'United States', 'United Kingdom', 'Australia', 'Canada', 'Singapore', 'Germany'].map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Currency</label>
          <select value={company.currency} onChange={e => updateCompanyField('currency', e.target.value)} className={selCls}>
            {['USD', 'INR', 'EUR', 'GBP', 'AUD', 'SGD', 'CAD'].map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Fiscal Year Start</label>
          <select value={company.fiscalYear} onChange={e => updateCompanyField('fiscalYear', e.target.value)} className={selCls}>
            {['January', 'April', 'July', 'October'].map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
      </div>

      <div className="flex justify-end mt-6 pt-5 border-t border-slate-border">
        <button onClick={handleSave} disabled={companySaving} className="px-6 py-2.5 bg-blue-accent hover:bg-blue-dark text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-60">
          {companySaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
