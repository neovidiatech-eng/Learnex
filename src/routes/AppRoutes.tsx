import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import DashboardLayout from '../components/layouts/DashboardLayout'
import AuthLayout from '../pages/Auth/components/AuthLayout'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import ProtectedRoute from './ProtectedRoute'
import Login from '../pages/Auth/Login'
import AddCourseModal from '../components/models/Course/AddCourseModal'

// Lazy loaded page components
const Dashboard = lazy(() => import('../features/admin/pages/Dashboard'))
const Students = lazy(() => import('../features/admin/pages/Students'))
const Teachers = lazy(() => import('../features/admin/pages/Teachers'))
const Courses = lazy(() => import('../features/admin/pages/Courses'))
const CourseDetails = lazy(() => import('../features/admin/pages/CourseDetails/CourseDetails'))
const Categories = lazy(() => import('../features/admin/pages/Categories/Categories'))
const Register = lazy(() => import('../pages/Auth/Register'))
const ForgotPassword = lazy(() => import('../pages/Auth/ForgotPassword'))
const ResetPassword = lazy(() => import('../pages/Auth/ResetPassword'))
const VerifyOTP = lazy(() => import('../pages/Auth/VerifyOTP'))
const Sessions = lazy(() => import('../features/admin/pages/Sessions'))
const Reviews = lazy(() => import('../features/admin/pages/Reviews'))
const Users = lazy(() => import('../features/admin/pages/Users'))
const Requests = lazy(() => import('../features/admin/pages/Requests/Requests'))
const Reports = lazy(() => import('../features/admin/pages/Reports/Reports'))
const Coupons = lazy(() => import('../features/admin/pages/Coupons'))
const OffersNotif = lazy(() => import('../features/admin/pages/Offers/OffersNotif'))
const Notification = lazy(() => import('../features/admin/pages/Notifications/Notification'))
const Transaction = lazy(() => import('../features/admin/pages/Transaction/Transaction'))
const Roles = lazy(() => import('../features/admin/pages/Roles/Roles'))
const Profile = lazy(() => import('../features/admin/pages/Profile'))
const Finance = lazy(() => import('../features/admin/pages/Finance'))
const ActivityLogs = lazy(() => import('../features/admin/pages/ActivityLogs'))
const SupportChat = lazy(() => import('../features/admin/pages/SupportChat/SupportChat'))
const Calender = lazy(() => import('../features/admin/pages/Calender'))
const Settings = lazy(() => import('../features/admin/pages/Settings'))
const Plans = lazy(() => import('../features/admin/pages/Plans/Plans'))
const Certificates = lazy(() => import('../features/admin/pages/Certificates/Certificates'))
const Banners = lazy(() => import('../features/admin/pages/Banners/Banners'))

/* ── Placeholder pages ── */
const Page = ({ title }: { title: string }) => (
  <div className="flex flex-col gap-2">
    <h1 className="text-2xl font-bold text-primary m-0">{title}</h1>
    <p className="text-[#8b9ab0] text-sm m-0">This is the {title} page.</p>
  </div>
)

export default function AppRoutes() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        {/* Auth routes */}
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>

        {/* Dashboard/Admin routes — Protected */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/sessions" element={<Sessions />} />
            <Route path="/enrollments" element={<Page title="Enrollments" />} />
            <Route path="/calender" element={<Calender />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path='/courses/addcourse' element={<AddCourseModal />} />
            <Route path='/courses/edit/:id' element={<AddCourseModal />} />

            {/* Operations */}
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/requests" element={<Requests />} />
            <Route path="/coupons" element={<Coupons />} />
            <Route path="/offers" element={<OffersNotif />} />
            <Route path='/banners' element={<Banners />} />

            {/* Platform */}
            <Route path="/support" element={<SupportChat />} />
            <Route path="/transactions" element={<Transaction />} />
            <Route path="/activity" element={<ActivityLogs />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/notifications" element={<Notification />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/roles" element={<Roles />} />
            <Route path="/users" element={<Users />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  )
}
