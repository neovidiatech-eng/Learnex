import { useState } from "react";
import RequestCard from "../components/RequestCard"
import { Activity, AlertCircle, EyeIcon, Edit, User } from 'lucide-react';
import { Table } from "../../../components/ui/Table";
import { createColumnHelper } from "@tanstack/react-table";



interface ActivityLog {
  userId: number;
  userName: string;
  action: string;
  timeStamp: string;
  ipAddress: string;
  role: string;
  module: string;
  status: string;
}

const cardDetails = [
  {
    title: "Total",
    number: "15",
    icon: Activity,
    upOrDown: true,
    numberOfUpDown: "",
    iconColorClass: "text-[#163f5f] bg-[#163f5f]/10"
  },
  {
    title: "Login",
    number: "12.3",
    upOrDown: true,
    icon: User,
    iconColorClass: "text-green-600 bg-green-100"
  },
  {
    title: "Total",
    number: "8.7",
    upOrDown: true,
    icon: AlertCircle,
    iconColorClass: "text-orange-600 bg-orange-100"
  },
  {
    title: "Failed",
    number: "3.2",
    upOrDown: true,
    icon: Edit,
    iconColorClass: "text-red-600 bg-red-100"
  }
];

const activityData = [
  {
    userId: 1,
    userName: "John Doe",
    action: "Login",
    timeStamp: "2022-01-01 12:00:00",
    ipAddress: "[IP_ADDRESS]",
    role: "Admin",
    module: "Auth",
    status: "Failed",
  },
  {
    userId: 1,
    userName: "John Doe",
    action: "Logout",
    timeStamp: "2022-01-01 12:00:00",
    ipAddress: "[IP_ADDRESS]",
    role: "Admin",
    module: "Auth",
    status: "Success",
  },
  {
    userId: 1,
    userName: "John Doe",
    action: "Delete",
    timeStamp: "2022-01-01 12:00:00",
    ipAddress: "[IP_ADDRESS]",
    role: "Admin",
    module: "Auth",
    status: "Success",
  },
  {
    userId: 1,
    userName: "John Doe",
    action: "Delete",
    timeStamp: "2022-01-01 12:00:00",
    ipAddress: "[IP_ADDRESS]",
    role: "Admin",
    module: "Auth",
    status: "Failed",
  },
  {
    userId: 1,
    userName: "John Doe",
    action: "Permission",
    timeStamp: "2022-01-01 12:00:00",
    ipAddress: "[IP_ADDRESS]",
    role: "Admin",
    module: "Auth",
    status: "Failed",
  },
  {
    userId: 1,
    userName: "John Doe",
    action: "Export",
    timeStamp: "2022-01-01 12:00:00",
    ipAddress: "[IP_ADDRESS]",
    role: "Admin",
    module: "Auth",
    status: "Success",
  },
  {
    userId: 1,
    userName: "John Doe",
    action: "Update",
    timeStamp: "2022-01-01 12:00:00",
    ipAddress: "[IP_ADDRESS]",
    role: "Admin",
    module: "Auth",
    status: "Success",
  },
  {
    userId: 1,
    userName: "John Doe",
    action: "Create",
    timeStamp: "2022-01-01 12:00:00",
    ipAddress: "[IP_ADDRESS]",
    role: "Admin",
    module: "Auth",
    status: "Success",
  },
]

const Tabs = [
  "All",
  "Login",
  "Logout",
  "Create",
  "Update",
  "Delete",
  "Permission",
  "Export"
]


const actionColors: Record<string, string> = {
  login: "bg-green-100 text-green-700",
  delete: "bg-red-100 text-red-700",
  update: "bg-orange-100 text-orange-700",
  create: "bg-blue-100 text-blue-700",
  permission: "bg-purple-100 text-purple-700",
  export: "bg-teal-100 text-teal-700",
};

const columnHelper = createColumnHelper<ActivityLog>();

const columns: any[] = [
  columnHelper.accessor("timeStamp", {
    header: "Time Stamp", cell: (info) => (
      <span className="text-sm text-gray-500 font-mono">{info.getValue()}</span>
    )
  }),
  columnHelper.accessor("userName", {
    header: "User Name", cell: (info) => (
      <span className="text-sm text-gray-500">{info.getValue()}</span>
    )
  }),
  columnHelper.accessor("role", {
    header: "Role", cell: (info) => (
      <span className="text-sm text-gray-500">{info.getValue()}</span>
    )
  }),
  columnHelper.accessor("action", {
    header: "Action", cell: (info) => {
      const val = info.getValue() as string;
      const lowerVal = val.toLowerCase();

      const colorClass = actionColors[lowerVal] || "bg-gray-100 text-gray-700";

      return (
        <span className={`px-2.5 py-1 rounded-full text-[13px] font-semibold ${colorClass}`}>
          {val}
        </span>
      )
    }
  }),

  columnHelper.accessor("module", {
    header: "Module", cell: (info) => (
      <span className="text-sm text-gray-500">{info.getValue()}</span>
    )
  }),
  columnHelper.accessor("ipAddress", {
    header: "IP Address", cell: (info) => (
      <span className="text-sm text-gray-500 ">{info.getValue()}</span>
    )
  }),


  columnHelper.accessor("status", {
    header: "Status", cell: (info) => (
      <span className="text-sm text-gray-500">{info.getValue()}</span>
    )
  }),

  columnHelper.display({
    id: "actions",
    header: "Actions",
    cell: () => (
      <div className="flex justify-center">
        <button className="hover:text-[#163f5f] hover:cursor-pointer transition-colors" aria-label="View">
          <EyeIcon className='w-4 h-4' />
        </button>
      </div>
    )
  })
]
function ActivityLogs() {

  const [activeTab, setActiveTab] = useState("All");

  const filteredData = activeTab === "All"
    ? activityData
    : activityData.filter(item => item.action.toLowerCase() === activeTab.toLowerCase());
  return (
    <div className="p-4 md:p-6 w-full max-w-full overflow-hidden">
      <div className="flex flex-col justify-between items-start mb-4">
        <h1 className="text-2xl font-bold text-[#163f5f] m-0">Activity Logs</h1>
        <span className="text-sm text-gray-500 ">{filteredData.length} activities found</span>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 w-full">
        {cardDetails.map((cardDetail, index) => (
          <RequestCard key={index} {...cardDetail} />
        ))}
      </div>
      <div>
        <div className="flex items-center gap-2 mt-4 overflow-x-auto scrollbar-hide pb-2 w-full">
          {Tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap text-xs font-semibold border rounded-full hover:cursor-pointer px-4 py-1.5 transition-all duration-200 ${activeTab === tab
                  ? "bg-[#163f5f] text-white border-[#163f5f] shadow-md shadow-[#163f5f]/10"
                  : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-[#163f5f] hover:border-gray-300"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="mt-2 bg-white rounded-xl">
          <Table data={filteredData} columns={columns} pagination={true} />
        </div>
      </div>
    </div>
  )
}

export default ActivityLogs 