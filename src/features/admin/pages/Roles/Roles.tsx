import { Plus, Shield } from "lucide-react";
import RolesStats from "./components/RolesStats";
import PermissionMatrix from "./components/PermissionMatrix";

export default function Roles() {
  return (
    <>
    <div className="flex justify-between">
      <div>
    <h3 className="text-lg font-semibold text-black">Roles & Permissions</h3>
    <span className="text-gray-400 text-[13px]">Manage access control for platform users </span>
      </div>
   <div className="flex gap-2">
        <button className="h-8 px-4 rounded-lg text-[#163f5f] text-xs font-medium flex gap-1 items-center bg-[#d9e4ee] hover:cursor-pointer">
          <Shield className="w-3 h-3"/>
          Permission Matrix
        </button>
        <button className="h-8 px-4 rounded-lg text-white text-xs font-medium flex gap-1 items-center bg-[#163f5f] hover:cursor-pointer">
          <Plus className="w-3 h-3"/>
          Add Role
        </button>
   </div>
    </div>
      <RolesStats />
      <PermissionMatrix />
    </>
  )
}
