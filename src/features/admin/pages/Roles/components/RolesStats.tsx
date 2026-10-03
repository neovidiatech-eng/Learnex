import { Pencil, Shield, Trash } from "lucide-react";
import { type RoleData } from "../Roles";

interface RolesStatsProps {
  roles: RoleData[];
  onEdit: (role: RoleData) => void;
  onDelete: (role: RoleData) => void;
}

export default function RolesStats({ roles, onEdit, onDelete }: RolesStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      {roles.map((role) => (
        <div key={role.id} className="rounded-2xl p-4 bg-white shadow-sm border border-slate-100 flex flex-col justify-between min-h-35">
          <div className="flex items-start justify-between gap-1">
            <div className="flex flex-col gap-2">
              <Shield
                className="size-8 rounded-full p-2"
                style={{
                  color: role.color,
                  backgroundColor: `${role.color}15`
                }}
              />
              <h2 className="text-md font-semibold text-gray-800 mt-1">{role.name}</h2>
              <span className="text-[11px] text-gray-400 line-clamp-2">
                {role.description || "No description provided."}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => onEdit(role)}
                title="Edit Role"
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <Pencil className="size-4" />
              </button>
              <button
                onClick={() => onDelete(role)}
                title="Delete Role"
                className="p-1 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <Trash className="size-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
