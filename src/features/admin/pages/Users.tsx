import { createColumnHelper } from "@tanstack/react-table";
import { Download, Edit, EyeIcon, Power, Search, Trash } from "lucide-react";
import AddButton from "../../../components/ui/AddButton";
import { Table } from "../../../components/ui/Table";
import { useEffect, useMemo, useState } from "react";
import AddModal from "../../../components/models/Users/AddModal";
import ViewModal from "../../../components/models/Users/ViewModal";
import EditModal from "../../../components/models/Users/EditModal";
import DeleteModal from "../../../components/models/DeleteModal";
import { useStaff, useexportStaff, useDeleteStaff, useStaffRoles, useUpdateStaffStatus } from "../hooks/useStaff";
import type { Staff } from "../../../types/staff";
import { useTranslation } from "react-i18next";

const columnHelper = createColumnHelper<Staff>();

const getStatusColor = (status: string) => {
  switch (status) {
    case "Active":
      return "bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20 shadow-[0_2px_10px_rgba(26,160,109,0.1)]";
    case "Inactive":
      return "bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20";
    case "Pending":
      return "bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20 shadow-[0_2px_10px_rgba(242,167,27,0.1)]";
    default:
      return "bg-gray-100 text-gray-800 border border-gray-200";
  }
};

export default function Users() {
  const { t } = useTranslation();
  const [page] = useState<string>("1");
  const [limit] = useState<string>("10");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [roleId, setRoleId] = useState<string>("");

  const { mutate: exportStaffData, isPending: isExporting } = useexportStaff();

  const handleExport = () => {
    exportStaffData(undefined, {
      onSuccess: (data: any) => {
        const url = window.URL.createObjectURL(new Blob([data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "staff.xlsx");
        document.body.appendChild(link);
        link.click();
        link.remove();
      },
    });
  };

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<Staff | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const { mutate: deleteStaff } = useDeleteStaff();
  const { mutate: toggleStaffStatus } = useUpdateStaffStatus();

  const handleDeleteStaff = () => {
    if (selectedRow) {
      deleteStaff(
        { staffId: selectedRow.id },
        {
          onSuccess: () => setIsDeleteOpen(false),
        }
      );
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data: rolesResponse } = useStaffRoles();
  const roles = rolesResponse?.data?.roles || [];
  const { data: staffData } = useStaff(page, limit, debouncedSearch, undefined, roleId);
  const staffList = staffData?.data?.staff || [];

  const columns: any = useMemo(() => [
    columnHelper.accessor("fullName", {
      header: t("users.colName"),
      cell: (info) => <span className="text-[#4a6680] font-medium">{info.getValue() as string}</span>,
    }),
    columnHelper.accessor("email", {
      header: t("users.colEmail"),
      cell: (info) => <span className="text-[#4a6680]">{info.getValue() as string}</span>,
    }),
    columnHelper.accessor((row) => row.role?.roleTranslations?.[0]?.name || row.role?.slug || "N/A", {
      id: "role",
      header: t("users.colRole"),
      cell: (info) => <span className="text-[#4a6680] text-[13px] bg-gray-100 px-2 py-1 rounded-full">{info.getValue() as string}</span>,
    }),
    columnHelper.accessor("status", {
      header: t("users.colStatus"),
      cell: (info) => {
        const val = info.getValue() as string;
        const localized = val === "Active" ? t("users.active") : val === "Inactive" ? t("users.inactive") : val === "Pending" ? t("users.pending") : val;
        return (
          <div className="flex items-center">
            <span className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase ${getStatusColor(val)}`}>
              {localized}
            </span>
          </div>
        );
      },
    }),
    columnHelper.accessor("createdAt", {
      header: t("users.colJoined"),
      cell: (info) => <span className="text-[#4a6680]">{new Date(info.getValue() as string).toLocaleDateString()}</span>,
    }),
    columnHelper.display({
      id: "actions",
      header: t("users.colActions"),
      cell: (info) => (
        <div className="flex items-center gap-3 text-[#b0c0d0]">
          <button
            type="button"
            className="hover:text-primary transition-colors cursor-pointer"
            aria-label={t("common.view")}
            title={t("common.view")}
            onClick={() => {
              setIsViewOpen(true);
              setSelectedRow(info.row.original);
            }}
          >
            <EyeIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="hover:text-primary transition-colors cursor-pointer"
            aria-label={t("common.edit")}
            title={t("common.edit")}
            onClick={() => {
              setIsEditOpen(true);
              setSelectedRow(info.row.original);
            }}
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            type="button"
            className={`transition-colors cursor-pointer ${
              (info.row.original as any).status?.toUpperCase() === "ACTIVE" || (info.row.original as any).user?.status?.toUpperCase() === "ACTIVE"
                ? "text-emerald-600 hover:text-amber-600"
                : "text-slate-400 hover:text-emerald-600"
            }`}
            aria-label={t("common.toggleStatus", "Toggle Status")}
            title="Toggle Status"
            onClick={() => {
              const current = ((info.row.original as any).status || (info.row.original as any).user?.status || "").toUpperCase();
              const nextStatus = current === "ACTIVE" ? "SUSPENDED" : "ACTIVE";
              toggleStaffStatus({ staffId: info.row.original.id, status: nextStatus });
            }}
          >
            <Power className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="hover:text-red-500 transition-colors cursor-pointer"
            aria-label={t("common.delete")}
            title={t("common.delete")}
            onClick={() => {
              setIsDeleteOpen(true);
              setSelectedRow(info.row.original);
            }}
          >
            <Trash className="w-4 h-4" />
          </button>
        </div>
      ),
    }),
  ], [t]);

  return (
    <div className="flex flex-col gap-6 max-w-350 w-full pt-4 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="page-title">{t("users.title")}</h1>
          <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{t("users.usersFound", { count: staffList.length })}</p>
        </div>
        <AddButton onClick={() => setIsAddOpen(true)}>
          {t("users.addUser")}
        </AddButton>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl border border-primary/10 shadow-sm">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-5 border-b border-primary/5 gap-4">
          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder={t("users.searchUsers")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full ps-10 pe-4 py-2 border border-primary/10 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all text-sm"
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative">
              <select
                value={roleId}
                onChange={(e) => setRoleId(e.target.value)}
                className="h-9.5 bg-white border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] ps-4 pe-9 outline-none focus:border-primary/30 appearance-none cursor-pointer hover:bg-[#f4f7fa]/50 transition-colors"
              >
                <option value="">{t("users.allRoles")}</option>
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>{role.roleTranslations?.[0]?.name || role.slug}</option>
                ))}
              </select>
              <svg className="absolute end-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8b9ab0] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
            <button
              type="button"
              onClick={handleExport}
              disabled={isExporting}
              className="h-9.5 px-4 bg-white hover:bg-[#f4f7fa] border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              {isExporting ? t("users.exporting") : t("users.export")}
            </button>
          </div>
        </div>

        {/* Table */}
        <Table data={staffList} columns={columns} pagination={true} pageSize={8} />
        <AddModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />
        <ViewModal isOpen={isViewOpen} onClose={() => setIsViewOpen(false)} staff={selectedRow as any} />
        <EditModal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} staff={selectedRow as any} />
        <DeleteModal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} name={selectedRow?.fullName || ""} onDelete={handleDeleteStaff} />
      </div>
    </div>
  );
}
