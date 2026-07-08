import { Pencil, Shield, Trash } from "lucide-react"

const stats=[
{
    role:"Super Admin",
    job:"Full system access with all permissions"
},
{
    role:"Admin",
    job:"Manage users, courses, and view reports"
},
{
    role:"Instructor",
    job:"Create and manage courses"
},
{
    role:"Student",
    job:"Access enrolled courses only"
},
]
export default function RolesStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      {stats.map((stat, index) => (
        <div key={index} className={`rounded-2xl p-4  bg-white shadow-sm`}>
          <div className="flex items-start justify-between gap-1">
            <div className="flex flex-col gap-2">
              <Shield className="size-8 text-gray-500 bg-gray-300 rounded-full p-2" />
              <h2 className="text-md font-medium text-gray-700">{stat.role}</h2>
                <span className={`text-[11px] text-gray-400`}>
              {stat.job}
            </span>
              </div>
            
            <div className=" rounded-full flex items-center justify-center gap-3 cursor-pointer">
              <Pencil className="size-5 text-gray-500 hover:bg-red-200 hover:text-red-400 rounded-lg  p-1"  />
              <Trash className="size-5 text-gray-500 hover:bg-red-200 hover:text-red-400 rounded-lg  p-1" />
            </div>

          </div>
        </div>
      ))}
    </div>
  )
}
