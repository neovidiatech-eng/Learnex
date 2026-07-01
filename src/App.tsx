import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DashboardLayout from './components/layouts/DashboardLayout'
import Dashboard from './features/admin/pages/Dashboard'
import Students from './features/admin/pages/Students'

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
          <Route path="/"             element={<Dashboard />} />

          <Route path="/students"     element={<Students />} />
          <Route path="/teachers"     element={<Page title="Teachers" />} />
          <Route path="/courses"      element={<Page title="Courses" />} />
          <Route path="/categories"   element={<Page title="Categories" />} />
          <Route path="/lessons"      element={<Page title="Lessons" />} />
          <Route path="/enrollments"  element={<Page title="Enrollments" />} />
          <Route path="/certificates" element={<Page title="Certificates" />} />
          <Route path="/notifications"element={<Page title="Notifications" />} />
          <Route path="/reports"      element={<Page title="Reports" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
