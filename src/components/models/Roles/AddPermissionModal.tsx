import { X, Shield, Check } from "lucide-react";
import { useEffect, useState } from "react";

export interface RoleData {
  id: string;
  name: string;
  permissions: string[];
  color?: string | null;
  [key: string]: unknown;
}

interface AddPermissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  roles: RoleData[];
  onSave: (updatedRoles: RoleData[]) => void;
}

const PERMISSIONS_LIST = [
  { id: "Manage Users", label: "Users" },
  { id: "Manage Courses", label: "Courses" },
  { id: "Manage Finance", label: "Finance" },
  { id: "View Reports", label: "Reports" },
  { id: "System Settings", label: "Settings" },
  { id: "Send Notifications", label: "Notifications" },
  { id: "Assign Roles", label: "Roles" },
  { id: "Export Data", label: "Export" }
];

export default function AddPermissionModal({ isOpen, onClose, roles, onSave }: AddPermissionModalProps) {
  const [localRoles, setLocalRoles] = useState<RoleData[]>([]);

  useEffect(() => {
    if (isOpen) {
      setLocalRoles(JSON.parse(JSON.stringify(roles)));
    }
  }, [isOpen, roles]);

  if (!isOpen) return null;

  const handleToggle = (roleId: string, permissionId: string) => {
    setLocalRoles(prev =>
      prev.map(role => {
        if (role.id !== roleId) return role;
        const hasPermission = role.permissions.includes(permissionId);
        const newPermissions = hasPermission
          ? role.permissions.filter((p: string) => p !== permissionId)
          : [...role.permissions, permissionId];
        return { ...role, permissions: newPermissions };
      })
    );
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(localRoles);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Model Content */}
      <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between p-6 border-b border-slate-100 shrink-0">
          <div>
            <h2 className="text-lg font-bold text-slate-900 font-sans">
              Permission Matrix
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Toggle permissions for each role. Changes take effect immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0 overflow-hidden">
          <div className="flex-1 overflow-x-auto p-6 scrollbar-none">
            <table className="w-full text-left border-collapse min-w-150">
              <thead className="m-0">
                <tr className="border-b border-slate-100">
                  <th className="pb-4 text-xs font-semibold text-slate-500 uppercase">Permission</th>
                  {localRoles.map(role => (
                    <th key={role.id} className="pb-4 text-center">
                      <div className="flex flex-col items-center ">
                        <div className="w-8 h-8 bg-sky-50 text-sky-600 rounded-full flex items-center justify-center">
                          <Shield className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-bold text-slate-600 tracking-wide mt-1">
                          {role.name}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PERMISSIONS_LIST.map(perm => (
                  <tr key={perm.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 text-xs font-medium text-slate-700">{perm.label}</td>
                    {localRoles.map(role => {
                      const hasPermission = role.permissions.includes(perm.id);
                      return (
                        <td key={role.id} className="py-4 text-center">
                          <div className="flex justify-center">
                            <button
                              type="button"
                              onClick={() => handleToggle(role.id, perm.id)}
                              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                                hasPermission ? 'bg-primary' : 'bg-slate-200'
                              }`}
                            >
                              <span
                                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                                  hasPermission ? 'translate-x-4' : 'translate-x-0'
                                }`}
                              />
                            </button>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-white mt-auto shrink-0">
            <div className="flex gap-3 justify-end w-full">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-[13px] font-bold text-white bg-primary hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                Save Permissions
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
