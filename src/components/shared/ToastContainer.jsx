import React from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
const ICONS  = { success:CheckCircle, error:AlertCircle, info:Info, warning:AlertTriangle };
const COLORS = { success:'bg-green-success/10 border-green-success/20 text-green-success', error:'bg-red-danger/10 border-red-danger/20 text-red-danger', info:'bg-blue-accent/10 border-blue-accent/20 text-blue-accent', warning:'bg-amber-warning/10 border-amber-warning/20 text-amber-warning' };
function Toast({ toast, onClose }) {
  const Icon = ICONS[toast.type] || ICONS.info;
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg min-w-[280px] max-w-sm animate-slide-in ${COLORS[toast.type]||COLORS.info}`}>
      <Icon size={18} className="flex-shrink-0" />
      <p className="flex-1 text-sm font-medium">{toast.message}</p>
      <button onClick={onClose} className="hover:opacity-70"><X size={16}/></button>
    </div>
  );
}
export function ToastContainer() {
  const { toasts, removeToast } = useUIStore();
  if (!toasts.length) return null;
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-50">
      {toasts.map(t => <Toast key={t.id} toast={t} onClose={() => removeToast(t.id)} />)}
    </div>
  );
}
