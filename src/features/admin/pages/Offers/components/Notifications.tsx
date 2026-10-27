import { createColumnHelper } from "@tanstack/react-table";
import { Edit, EyeIcon, Trash, Search } from "lucide-react";
import { Table } from "../../../../../components/ui/Table";
import OffersNotifCard, { type OffersNotifCardProps } from "./OffersNotifCard";
import { Bell, AlertTriangle, MessageSquare, Mail } from "lucide-react";
import ViewModal from "../../../../../components/models/Notifications/ViewModal";
import { useState } from "react";
import EditModal from "../../../../../components/models/Notifications/EditModal";
import DeleteModal from "../../../../../components/models/DeleteModal";
import { useTranslation } from "react-i18next";

export type NotificationItem = {
  title: string;
  desc: string;
  target: string;
  status?: string;
};

const mockData: NotificationItem[] = [
  { title: "New Offer", desc: "Check out our latest offer", target: "All Users" },
  { title: "New Offer", desc: "Check out our latest offer", target: "All Users" },
  { title: "New Offer", desc: "Check out our latest offer", target: "All Users" },
  { title: "New Offer", desc: "Check out our latest offer", target: "All Users" },
  { title: "New Offer", desc: "Check out our latest offer", target: "All Users" },
  { title: "New Offer", desc: "Check out our latest offer", target: "All Users" },
  { title: "New Offer", desc: "Check out our latest offer", target: "All Users" },
  { title: "New Offer", desc: "Check out our latest offer", target: "All Users" },
  { title: "New Offer", desc: "Check out our latest offer", target: "All Users" },
  { title: "New Offer", desc: "Check out our latest offer", target: "All Users" }
];

const columnHelper = createColumnHelper<NotificationItem>();

function Notifications() {
  const { t } = useTranslation();
  const [isViewOpen, setisViewOpen] = useState(false);
  const [selectedNotfication, setSelectedNotification] = useState<NotificationItem | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const notificationCardData: OffersNotifCardProps[] = [
    {
      title: t("offers.totalNotifications"),
      number: "128",
      icon: Bell,
      ishiddenArrow: true
    },
    {
      title: t("offers.unread"),
      number: "12",
      icon: Mail,
      upOrDown: true,
      numberOfUpDown: t("offers.todayCount", { count: 3 }),
    },
    {
      title: t("offers.systemAlerts"),
      number: "2",
      icon: AlertTriangle,
      upOrDown: false,
      numberOfUpDown: t("offers.requiresAction"),
    },
    {
      title: t("offers.newMessages"),
      number: "8",
      icon: MessageSquare,
      ishiddenArrow: true
    }
  ];

  const columns: any = [
    columnHelper.accessor("title", {
      header: t("offers.colTitle"),
      cell: (info) => (
        <span className="text-[13px] font-bold text-[#1a1a2e]">{info.getValue()}</span>
      )
    }),
    columnHelper.accessor("desc", {
      header: t("offers.colDesc"),
      cell: (info) => (
        <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
      )
    }),
    columnHelper.accessor("target", {
      header: t("offers.colTarget"),
      cell: (info) => (
        <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
      )
    }),
    columnHelper.display({
      id: 'actions',
      header: t("offers.colActions"),
      cell: (info) => (
        <div className="flex items-center gap-3 text-[#b0c0d0]">
          <button className="hover:text-[#163f5f] transition-colors cursor-pointer" aria-label="View"
            onClick={() => {
              setisViewOpen(true);
              setSelectedNotification(info.row.original);
            }}
          >
            <EyeIcon className='w-4 h-4' />
          </button>
          <button className="hover:text-[#163f5f] transition-colors cursor-pointer" aria-label="Edit"
            onClick={() => {
              setIsEditOpen(true);
              setSelectedNotification(info.row.original);
            }}>
            <Edit className='w-4 h-4' />
          </button>
          <button className="hover:text-red-500 transition-colors cursor-pointer" aria-label="Delete"
            onClick={() => {
              setIsDeleteOpen(true);
              setSelectedNotification(info.row.original);
            }}
          >
            <Trash className='w-4 h-4' />
          </button>
        </div>
      ),
    }),
  ];

  return (
    <div className='flex flex-col gap-4'>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-5 w-full">
        {notificationCardData.map((card, index) => (
          <OffersNotifCard key={index} {...card} />
        ))}
      </div>
      {/* Table Container */}
      <div className="flex flex-col bg-white rounded-xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] mt-4">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 border-b border-[#163f5f]/10">
          <div className="relative w-full sm:max-w-200">
            <Search className='w-4 h-4 text-[#8b9ab0] absolute start-3 top-1/2 -translate-y-1/2' />
            <input
              type="text"
              placeholder={t("offers.searchNotifications")}
              className="w-full h-10 bg-[#f8fafc] border border-[#163f5f]/10 rounded-lg outline-none text-[13px] text-[#1a1a2e] ps-9 pe-4 focus:border-[#163f5f]/30 focus:bg-white transition-colors"
            />
          </div>
        </div>
        {/* Table */}
        <Table data={mockData} columns={columns} pagination={true} pageSize={8} />
        <ViewModal isOpen={isViewOpen} onClose={() => { setisViewOpen(false); }} notification={selectedNotfication} />
        <EditModal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} notification={selectedNotfication} />
        <DeleteModal isOpen={isDeleteOpen} onClose={() => { setIsDeleteOpen(false); }} name={selectedNotfication?.title || ""} />
      </div>

    </div>)
}

export default Notifications