import { Search, EyeIcon } from "lucide-react";
import TransicationStats from "./components/TransicationStats";
import { Table } from "../../../../components/ui/Table";
import { createColumnHelper } from "@tanstack/react-table";
import { Select, DatePicker } from 'antd';
import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import ViewTransicationModal from "../../../../components/models/ViewTransicationModal";

const currencies = [
    { code: "EGP", symbol: "LE", name: "Egyptian Pound" },
    { code: "USD", symbol: "$", name: "United States Dollar" },
    { code: "EUR", symbol: "€", name: "Euro" },
    { code: "GBP", symbol: "£", name: "British Pound" },
];

export type TransactionData = {
  type: string;
  description: string;
  amount: string;
  currency: string;
  date: string;
  status: string;
  amountColor?: string;
  typeColor?: string;
};

const mockData: TransactionData[] = [
  {
    type: "withdrawal",
    description: "صرف طلب السحب رقم #AHMEDTEACHER",
    amount: "40.00",
    currency: "EGP",
    date: "5/24/2026",
    status: "Completed",
    amountColor: "text-amber-500",
    typeColor: "text-amber-500",
  },
  {
    type: "Expense",
    description: "ميتسبي",
    amount: "48.50",
    currency: "EGP",
    date: "5/23/2026",
    status: "Completed",
    amountColor: "text-amber-500",
    typeColor: "text-amber-500",
  },
  {
    type: "Subscription",
    description: "subscription",
    amount: "120.00",
    currency: "EGP",
    date: "5/23/2026",
    status: "Completed",
    amountColor: "text-emerald-500",
    typeColor: "text-emerald-500",
  },
  {
    type: "withdrawal",
    description: "صرف طلب السحب رقم #AHMEDTEACHER",
    amount: "40.00",
    currency: "EGP",
    date: "5/24/2026",
    status: "Completed",
    amountColor: "text-amber-500",
    typeColor: "text-amber-500",
  },
  {
    type: "Expense",
    description: "ميتسبي",
    amount: "48.50",
    currency: "EGP",
    date: "5/23/2026",
    status: "Completed",
    amountColor: "text-amber-500",
    typeColor: "text-amber-500",
  },
  {
    type: "Subscription",
    description: "subscription",
    amount: "120.00",
    currency: "EGP",
    date: "5/23/2026",
    status: "Completed",
    amountColor: "text-emerald-500",
    typeColor: "text-emerald-500",
  }
];

const columnHelper = createColumnHelper<TransactionData>();

export default function Transaction() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [selected , setSelected] = useState<TransactionData | null>(null);

  const handleViewTransaction = (transaction: TransactionData) => {
    setSelected(transaction);
    setIsOpen(true);
  };

  const columns: any = useMemo(() => [
    columnHelper.accessor("type", {
      header: t("transactions.colType"),
      cell: (info) => (
        <span className={`text-[13px] font-medium ${info.row.original.typeColor || 'text-gray-700'}`}>
          {info.getValue()}
        </span>
      )
    }),
    columnHelper.accessor("description", {
      header: t("transactions.colDescription"),
      cell: (info) => (
        <span className="text-[13px] text-gray-700 font-medium">{info.getValue()}</span>
      )
    }),
    columnHelper.accessor("amount", {
      header: t("transactions.colAmount"),
      cell: (info) => (
        <span className={`text-[13px] font-bold ${info.row.original.amountColor || 'text-gray-700'}`}>
          {info.getValue()} <span className="text-[10px] font-medium text-gray-400">{info.row.original.currency}</span>
        </span>
      )
    }),
    columnHelper.accessor("date", {
      header: t("transactions.colDate"),
      cell: (info) => (
        <span className="text-[13px] text-gray-700 font-medium">{info.getValue()}</span>
      )
    }),
    columnHelper.accessor("status", {
      header: t("transactions.colStatus"),
      cell: (info) => (
        <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
          {info.getValue()}
        </span>
      )
    }),
    columnHelper.display({
      id: 'actions',
      header: t("transactions.colActions"),
      cell: (info) => (
        <div className="flex items-center gap-3 text-gray-400">
          <button className="hover:text-[#163f5f] transition-colors cursor-pointer" aria-label="View" 
            onClick={() => handleViewTransaction(info.row.original)}
          >
            <EyeIcon className='w-4 h-4' />
          </button>
        </div>
      ),
    }),
  ], [t]);

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-[24px] font-bold text-gray-900">{t("transactions.title")}</h3>
          <span className="text-gray-400 text-[13px] font-medium mt-1 block">{t("transactions.subtitle")}</span>
        </div>
        <div className="relative inline-flex items-center mt-1">
          <svg className="w-4 h-4 text-gray-700 absolute end-3 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
          <select  
            className="appearance-none rounded-lg bg-white border border-gray-200 text-gray-700 text-[13px] hover:bg-gray-50 hover:cursor-pointer ps-4 pe-9 py-2 outline-none font-medium shadow-sm"
          >
            {currencies.map((currency, index) => (
              <option key={index} value={currency.code}>{currency.code} {currency.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <TransicationStats />

      {/* Filters */}
      <div className="flex flex-col gap-4 mt-2">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute start-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder={t("transactions.searchPlaceholder")} 
              className="w-full bg-white border border-gray-200 rounded-xl ps-9 pe-4 py-2.5 text-[13px] text-gray-700 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>
          <Select 
            defaultValue="all"
            className="w-full md:w-37.5 h-10.5"
            options={[
              { value: 'all', label: t("transactions.allTypes") },
              { value: 'withdrawal', label: t("transactions.withdrawal") },
              { value: 'expense', label: t("transactions.expense") },
              { value: 'subscription', label: t("transactions.subscription") },
              { value: 'payout', label: t("transactions.payout") },
            ]}
          />
          <Select 
            defaultValue="all"
            className="w-full md:w-37.5 h-10.5"
            options={[
              { value: 'all', label: t("transactions.allStatuses") },
              { value: 'completed', label: t("transactions.completed") },
              { value: 'pending', label: t("transactions.pending") },
              { value: 'cancelled', label: t("transactions.cancelled") },
            ]}
          />
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex flex-col gap-1.5 ">
            <label className="text-[12px] font-medium text-gray-400 ms-1">{t("transactions.fromDate")}</label>
            <DatePicker 
              className="w-full h-10.5 rounded-2xl" 
              placeholder={t("transactions.selectStartDate")}
            />
          </div>
          <div className="flex-1 flex flex-col gap-1.5 ">
            <label className="text-[12px] font-medium text-gray-400 ms-1">{t("transactions.toDate")}</label>
            <DatePicker 
              className="w-full h-10.5 rounded-2xl" 
              placeholder={t("transactions.selectEndDate")}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm mt-2">
        <Table 
          data={mockData} 
          columns={columns} 
          pagination={false} 
          className="border-none shadow-none rounded-none"
        />
      </div>
      <ViewTransicationModal isOpen={isOpen} onClose={() => setIsOpen(false)} transaction={selected} />
    </div>
  );
}
