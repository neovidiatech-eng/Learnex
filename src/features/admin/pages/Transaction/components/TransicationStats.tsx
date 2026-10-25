import { DollarSign, TrendingDown, TrendingUp, RefreshCcw } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function TransicationStats() {
  const { t } = useTranslation();
  const stats = [
    {
      label: t("transactions.totalRevenue"),
      value: '5580.00',
      currency: 'EGP',
      icon: <TrendingUp className="w-4 h-4 text-emerald-500" />,
      iconBg: 'bg-emerald-50',
      valueColor: 'text-emerald-500',
      cardStyle: 'bg-white border-gray-100',
    },
    {
      label: t("transactions.totalExpenses"),
      value: '2501.50',
      currency: 'EGP',
      icon: <TrendingDown className="w-4 h-4 text-rose-500" />,
      iconBg: 'bg-rose-50',
      valueColor: 'text-rose-500',
      cardStyle: 'bg-white border-gray-100',
    },
    {
      label: t("transactions.netProfit"),
      value: '3078.50',
      currency: 'EGP',
      icon: <DollarSign className="w-4 h-4 text-blue-500" />,
      iconBg: 'bg-blue-100',
      valueColor: 'text-blue-600',
      cardStyle: 'bg-[#f4f8ff] border-blue-200',
      pill: '-55.2%',
    },
    {
      label: t("transactions.completedTransactions"),
      value: '43',
      icon: <RefreshCcw className="w-4 h-4 text-emerald-500" />,
      iconBg: 'bg-emerald-50',
      valueColor: 'text-emerald-500',
      cardStyle: 'bg-white border-gray-100',
    },
    {
      label: t("transactions.pendingTransactions"),
      value: '0',
      icon: <RefreshCcw className="w-4 h-4 text-amber-500" />,
      iconBg: 'bg-amber-50',
      valueColor: 'text-amber-500',
      cardStyle: 'bg-white border-gray-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-6">
      {stats.map((stat, index) => (
        <div key={index} className={`rounded-2xl p-4 border ${stat.cardStyle} flex flex-col gap-3 shadow-sm`}>
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${stat.iconBg}`}>
              {stat.icon}
            </div>
            <span className="text-[13px] font-medium text-gray-500">{stat.label}</span>
          </div>
          
          <div className="mt-1 flex flex-col">
            <span className={`text-[24px] font-bold ${stat.valueColor}`}>
              {stat.value}
            </span>
            <div className="flex items-center gap-1 mt-1">
              {stat.currency && <span className="text-[11px] font-medium text-gray-400">{stat.currency}</span>}
              {stat.pill && (
                <span className="text-[10px] font-bold text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded-md ms-1">
                  {stat.pill}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}