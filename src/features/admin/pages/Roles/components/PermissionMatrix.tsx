import { CheckCircle, XCircle } from "lucide-react";

const permissions = [
  { name: "Manage Users", superAdmin: true, admin: true, instructor: false, student: false },
  { name: "Manage Courses", superAdmin: true, admin: true, instructor: true, student: false },
  { name: "View Reports", superAdmin: true, admin: true, instructor: false, student: false },
  { name: "Manage Finance", superAdmin: true, admin: false, instructor: false, student: false },
  { name: "System Settings", superAdmin: true, admin: false, instructor: false, student: false },
  { name: "Assign Roles", superAdmin: true, admin: false, instructor: false, student: false },
  { name: "Send Notifications", superAdmin: true, admin: false, instructor: false, student: false },
  { name: "Export Data", superAdmin: true, admin: false, instructor: false, student: false },
];

export default function PermissionMatrix() {
  return (
    <div className="bg-white rounded-2xl shadow-sm mt-6 overflow-hidden border border-gray-100 mb-8">
      <div className="p-6 pb-4">
        <h3 className="text-md font-semibold text-gray-800">Permission Matrix</h3>
        <p className="text-xs text-gray-400">Assign permissions per role</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-175">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Permission</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">Super Admin</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">Admin</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">Instructor</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">Student</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {permissions.map((perm, idx) => (
              <tr key={idx} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-xs font-medium text-gray-700">{perm.name}</td>
                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center">
                    {perm.superAdmin ? <CheckCircle className="size-4 text-green-500" strokeWidth={1.5} /> : <XCircle className="size-4 text-gray-200" strokeWidth={1.5} />}
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center">
                    {perm.admin ? <CheckCircle className="size-4 text-green-500" strokeWidth={1.5} /> : <XCircle className="size-4 text-gray-200" strokeWidth={1.5} />}
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center">
                    {perm.instructor ? <CheckCircle className="size-4 text-green-500" strokeWidth={1.5} /> : <XCircle className="size-4 text-gray-200" strokeWidth={1.5} />}
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center">
                    {perm.student ? <CheckCircle className="size-4 text-green-500" strokeWidth={1.5} /> : <XCircle className="size-4 text-gray-200" strokeWidth={1.5} />}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
