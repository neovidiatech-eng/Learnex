import { CreditCard, RefreshCw, FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface UpfrontPlanCardProps {
  totalMonths: number;
  remaining: number;
  invoices: number;
}

export function UpfrontPlanCard({ totalMonths, remaining, invoices }: UpfrontPlanCardProps) {
  const { t } = useTranslation();
  return (
    <div className="border border-indigo-100 rounded-xl overflow-hidden">
      <div className="bg-indigo-50/50 px-3 py-2 border-b border-indigo-100 flex items-center gap-1.5">
        <div className="bg-indigo-100 p-1 rounded"><CreditCard className="w-3 h-3 text-indigo-600"/></div>
        <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">{t('plans.upfrontPlan', 'UPFRONT PLAN')}</span>
      </div>
      <div className="grid grid-cols-3 divide-x divide-indigo-50 p-3 bg-white">
        <div className="flex flex-col items-center justify-center">
          <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">{t('common.total', 'Total')}</span>
          <span className="text-[13px] font-bold text-slate-800">{totalMonths} {t('common.months', 'Months')}</span>
        </div>
        <div className="flex flex-col items-center justify-center">
          <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">{t('common.remaining', 'Remaining')}</span>
          <div className="flex items-center gap-1.5 text-[13px] font-bold text-slate-800">
            <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
              <RefreshCw className="w-2.5 h-2.5"/>
            </div>
            {remaining}
          </div>
        </div>
        <div className="flex flex-col items-center justify-center">
          <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">{t('finance.invoices', 'Invoices')}</span>
          <div className="flex items-center gap-1.5 text-[13px] font-bold text-slate-800">
            <div className="w-4 h-4 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
              <FileText className="w-2.5 h-2.5"/>
            </div>
            {invoices}
          </div>
        </div>
      </div>
    </div>
  );
}
