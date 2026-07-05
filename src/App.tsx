import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DashboardLayout from './components/layouts/DashboardLayout'
import Dashboard from './features/admin/pages/Dashboard'
import Students from './features/admin/pages/Students'
import Teachers from './features/admin/pages/Teachers'
import Courses from './features/admin/pages/Courses'
import CourseDetails from './features/admin/pages/CourseDetails'
import Categories from './features/admin/pages/Categories'
import Sessions from './features/admin/pages/Sessions'
import Reviews from './features/admin/pages/Reviews'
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
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />


          <Route path="/students" element={<Students />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/enrollments" element={<Page title="Enrollments" />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/requests" element={<Page title="Requests" />} />
          <Route path="/coupons" element={<Page title="Coupons" />} />
          <Route path="/offers" element={<Page title="Offers & Promotions" />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/certificates" element={<Page title="Certificates" />} />
          <Route path="/notifications" element={<Page title="Notifications" />} />
          <Route path="/reports" element={<Page title="Reports" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
