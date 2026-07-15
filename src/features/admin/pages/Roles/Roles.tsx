import { Plus, Shield } from "lucide-react";
import RolesStats from "./components/RolesStats";
import PermissionMatrix from "./components/PermissionMatrix";
import { useState } from "react";
import AddRoleModal from "../../../../components/models/Roles/AddRoleModal";
import AddPermissionModal from "../../../../components/models/Roles/AddPermissionModal";
import { type RolesFormValues } from "../../../../lib/schema/RolesSchema";
import DeleteModal from "../../../../components/models/DeleteModal";

export interface RoleData {
  id: string;
  name: string;
  description: string;
  color: string;
  permissions: string[];
}

const INITIAL_ROLES: RoleData[] = [
  {
    id: "1",
    name: "Super Admin",
    description: "Full system access with all permissions",
    color: "#163f5f",
    permissions: ["Manage Users", "Manage Courses", "View Reports", "Manage Finance", "System Settings", "Assign Roles", "Send Notifications", "Export Data"]
  },
  {
    id: "2",
    name: "Admin",
    description: "Manage users, courses, and view reports",
    color: "#0d9488",
    permissions: ["Manage Users", "Manage Courses", "View Reports", "Manage Teachers", "Manage Students"]
  },
  {
    id: "3",
    name: "Instructor",
    description: "Create and manage courses",
    color: "#7c3aed",
    permissions: ["Manage Courses", "Manage Students"]
  },
  {
    id: "4",
    name: "Student",
    description: "Access enrolled courses only",
    color: "#059669",
    permissions: ["Manage Courses"]
  }
];

export default function Roles() {
  const [roles, setRoles] = useState<RoleData[]>(INITIAL_ROLES);
  const [selectedRole, setSelectedRole] = useState<RoleData | undefined>(undefined);
  const [addRoleModal, setAddRoleModal] = useState(false);
  const [permissionModal, setPermissionModal] = useState(false);
  const[deleteModal, setDeleteModal] = useState(false);

  const handleEdit = (role: RoleData) => {
    setSelectedRole(role);
    setAddRoleModal(true);
  };

  const handleDelete = (role: RoleData) => {
    setSelectedRole(role);
    setDeleteModal(true);
  };

  const handleFormSubmit = (data: RolesFormValues) => {
    if (selectedRole) {
      setRoles(prev => prev.map(r => r.id === selectedRole.id ? { ...r, ...data, description: data.description || "" } : r));
    } else {
      const newRole: RoleData = {
        id: Date.now().toString(),
        name: data.name,
        description: data.description || "",
        color: data.color,
        permissions: data.permissions
      };
      setRoles(prev => [...prev, newRole]);
    }
  };

  return (
    <>
    <div className="flex justify-between">
      <div>
        <h3 className="text-lg font-semibold text-black">Roles & Permissions</h3>
        <span className="text-gray-400 text-[13px]">Manage access control for platform users </span>
      </div>
      <div className="flex gap-2">
        <button 
        onClick={() => {
          setPermissionModal(true);
        }}
        className="h-8 px-4 rounded-lg text-[#163f5f] text-xs font-medium flex gap-1 items-center bg-[#d9e4ee] hover:cursor-pointer">
          <Shield className="w-3 h-3"/>
          Permission Matrix
        </button>
        <button 
          onClick={() => {
            setSelectedRole(undefined);
            setAddRoleModal(true);
          }}
          className="h-8 px-4 rounded-lg text-white text-xs font-medium flex gap-1 items-center bg-[#163f5f] hover:cursor-pointer"
        >
          <Plus className="w-3 h-3"/>
          Add Role
        </button>
      </div>
    </div>
    <RolesStats roles={roles} onEdit={handleEdit} onDelete={handleDelete} />
    <PermissionMatrix />
    <AddRoleModal 
      isOpen={addRoleModal} 
      onClose={() => {
        setAddRoleModal(false);
        setSelectedRole(undefined);
      }} 
      roleToEdit={selectedRole}
      onSubmitSuccess={handleFormSubmit}
    />
    <DeleteModal 
        isOpen={deleteModal}
        onClose={() => {
          setDeleteModal(false);
          setSelectedRole(undefined);
        } } name={selectedRole?.name}    
    />
    <AddPermissionModal
      isOpen={permissionModal}
      onClose={() => setPermissionModal(false)}
      roles={roles}
      onSave={(updatedRoles) => {
        setRoles(updatedRoles);
        setPermissionModal(false);
      }}
    />
    </>
  );
}
