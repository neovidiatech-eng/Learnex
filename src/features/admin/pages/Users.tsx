import { createColumnHelper } from "@tanstack/react-table";
import { Download, Edit, EyeIcon, Search, Trash } from "lucide-react";
import AddButton from "../../../components/ui/AddButton";
import { Table } from "../../../components/ui/Table";
import { useEffect, useState } from "react";
import AddModal from "../../../components/models/Users/AddModal";
import ViewModal from "../../../components/models/Users/ViewModal";
import EditModal from "../../../components/models/Users/EditModal";
import DeleteModal from "../../../components/models/DeleteModal";
import { useStaff, useexportStaff, useDeleteStaff, useStaffRoles } from "../hooks/useStaff";
import type { Staff } from "../../../types/staff";

const columnHelper = createColumnHelper<Staff>();

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active': return 'bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20 shadow-[0_2px_10px_rgba(26,160,109,0.1)]'
    case 'Inactive': return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20'
    case 'Pending': return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20 shadow-[0_2px_10px_rgba(242,167,27,0.1)]'
    default: return 'bg-gray-100 text-gray-800 border border-gray-200'
  }
}



export default function Users() {
  const [page] = useState<string>("1")
  const [limit] = useState<string>("10")
  const [debouncedSearch, setDebouncedSearch] = useState<string>("")
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [roleId, setRoleId] = useState<string>("")
  // const [status, setStatus] = useState<string>("")



  const { mutate: exportStaffData, isPending: isExporting } = useexportStaff();

  const handleExport = () => {
    exportStaffData(undefined, {
      onSuccess: (data: any) => {
        const url = window.URL.createObjectURL(new Blob([data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'staff.xlsx');
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
    });
  };

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<Staff | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const { mutate: deleteStaff } = useDeleteStaff();

  const handleDeleteStaff = () => {
    if (selectedRow) {
      deleteStaff({ staffId: selectedRow.id }, {
         onSuccess: () => setIsDeleteOpen(false)
      });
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



  const columns: any = [
    columnHelper.accessor('fullName', {
      header: 'NAME',
      cell: (info) => <span className="text-[#4a6680]">{info.getValue() as string}</span>,
    }),
    columnHelper.accessor('email', {
      header: 'EMAIL',
      cell: (info) => <span className="text-[#4a6680]">{info.getValue() as string}</span>,
    }),
    columnHelper.accessor((row) => row.role?.roleTranslations?.[0]?.name || row.role?.slug || 'N/A', {
      id: 'role',
      header: 'ROLE',
      cell: (info) => <span className="text-[#4a6680] text-[13px] bg-gray-100 px-2 py-1 rounded-full">{info.getValue() as string}</span>,
    }),
    columnHelper.accessor('status', {
      header: 'STATUS',
      cell: (info) => (
        <div className="flex items-center">
          <span className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase ${getStatusColor(info.getValue() as string)}`}>
            {info.getValue() as string}
          </span>
        </div>
      ),
    }),
    columnHelper.accessor('createdAt', {
      header: 'JOINED',
      cell: (info) => <span className="text-[#4a6680]">{new Date(info.getValue() as string).toLocaleDateString()}</span>,
    }),
    columnHelper.display({
      id: 'actions',
      header: 'ACTIONS',
      cell: (info) => (
        <div className="flex items-center gap-3 text-[#b0c0d0]">
          <button className="hover:text-primary transition-colors cursor-pointer" aria-label="View"
            onClick={() => {
              setIsViewOpen(true)
              setSelectedRow(info.row.original)

            }}
          >
            <EyeIcon className='w-4 h-4' />
          </button>
          <button className="hover:text-primary transition-colors cursor-pointer" aria-label="Edit"
            onClick={() => {
              setIsEditOpen(true);
              setSelectedRow(info.row.original)
            }}
          >
            <Edit className='w-4 h-4' />
          </button>
          <button className="hover:text-red-500 transition-colors cursor-pointer" aria-label="Delete"
            onClick={() => {
              setIsDeleteOpen(true)
              setSelectedRow(info.row.original)
            }}
          >
            <Trash className='w-4 h-4' />
          </button>
        </div>
      ),
    })
  ];

  return (
    <div className="flex flex-col gap-6 max-w-350 w-full pt-4 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{staffList.length} users found</p>
        </div>
        <AddButton onClick={() => setIsAddOpen(true)}>
          Add User
        </AddButton>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl border border-primary/10 shadow-sm ">

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-5 border-b border-primary/5 gap-4">
          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-primary/10 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all text-sm"
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative">
              <select 
                value={roleId}
                onChange={(e) => setRoleId(e.target.value)}
                className="h-9.5 bg-white border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] pl-4 pr-9 outline-none focus:border-primary/30 appearance-none cursor-pointer hover:bg-[#f4f7fa]/50 transition-colors">
                <option value="">All Roles</option>
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>{role.roleTranslations?.[0]?.name || role.slug}</option>
                ))}
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8b9ab0] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
            <button 
              onClick={handleExport}
              disabled={isExporting}
              className="h-9.5 px-4 bg-white hover:bg-[#f4f7fa] border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Download className='w-4 h-4' />
              {isExporting ? 'Exporting...' : 'Export'}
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
