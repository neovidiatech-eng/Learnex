import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DashboardLayout from './components/layouts/DashboardLayout'
import Dashboard from './features/admin/pages/Dashboard'
import Students from './features/admin/pages/Students'
import Teachers from './features/admin/pages/Teachers'
import Courses from './features/admin/pages/Courses'
import CourseDetails from './features/admin/pages/CourseDetails/CourseDetails'
import Categories from './features/admin/pages/Categories/Categories'
import AuthLayout from './pages/Auth/components/AuthLayout'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import ForgotPassword from './pages/Auth/ForgotPassword'
import ResetPassword from './pages/Auth/ResetPassword'
import VerifyOTP from './pages/Auth/VerifyOTP'
import Sessions from './features/admin/pages/Sessions'
import Reviews from './features/admin/pages/Reviews'
import Users from './features/admin/pages/Users'
import Requests from './features/admin/pages/Requests/Requests'
import Reports from './features/admin/pages/Reports/Reports'
import Coupons from './features/admin/pages/Coupons'
import OffersNotif from './features/admin/pages/Offers/OffersNotif'
import Notification from './features/admin/pages/Notifications/Notification'
import Transaction from './features/admin/pages/Transaction/Transaction'
import Roles from './features/admin/pages/Roles/Roles'
import Profile from './features/admin/pages/Profile'
import Finance from './features/admin/pages/Finance'
import ActivityLogs from './features/admin/pages/ActivityLogs'
import SupportChat from './features/admin/pages/SupportChat'
import Calender from './features/admin/pages/Calender'
/* ── Placeholder pages ── */
const Page = ({ title }: { title: string }) => (
  <div className="flex flex-col gap-2">
    <h1 className="text-2xl font-bold text-[#163f5f] m-0">{title}</h1>
    <p className="text-[#8b9ab0] text-sm m-0">This is the {title} page.</p>
  </div>
)

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard"             element={<Dashboard />} />
          <Route path="/students"     element={<Students />} />
          <Route path="/teachers"     element={< Teachers/>} />
          <Route path="/courses"      element={<Courses />} />
          <Route path="/courses/:id"  element={<CourseDetails />} />
          <Route path="/categories"   element={<Categories />} />
          <Route path="/sessions"     element={<Sessions />} />
          <Route path="/enrollments"  element={<Page title="Enrollments" />} />
          <Route path='/calender' element={<Calender/>} />
          <Route path="/certificates" element={<Page title="Certificates" />} />
          
          {/* Operations */}
          <Route path="/reviews"      element={<Reviews />} />
          <Route path="/requests"     element={<Requests />} />
          <Route path="/coupons"      element={<Coupons />} />
          <Route path="/offers"   element={<OffersNotif />} />
          
          
          {/* Platform */}
          <Route path="/support"      element={<SupportChat />} />
          <Route path="/transactions" element={<Transaction />} />
          <Route path="/activity"     element={<ActivityLogs />} />
          <Route path="/reports"      element={<Reports />} />
          <Route path="/notifications"element={<Notification />} />
          <Route path="/finance"      element={<Finance />} />
          <Route path="/roles"        element={<Roles />} />
          <Route path="/users" element={<Users />} />
          <Route path="/settings"     element={<Page title="Settings" />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
