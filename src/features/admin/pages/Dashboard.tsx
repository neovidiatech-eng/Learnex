import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import DashboardStats from '../components/DashboardStats'
import Chart from '../components/Chart'
import Piechart from '../components/Piechart'
import Barchart from '../components/BarCharts'
import RevenueChart from '../components/RevenueChart'
import QuickActions from '../components/QuickActions'
import RecentActivity from '../components/RecentActivity'
import RecentNotif from '../components/RecentNotif'
import { useDashboard } from '../hooks/useDashboard'
import LoadingSpinner from '../../../components/ui/LoadingSpinner'

const Dashboard = () => {
  const { t, i18n } = useTranslation();
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const { data: response, isLoading, error } = useDashboard(selectedYear, i18n.language || "ar");

  const dashboardData = response?.data;

  if (isLoading && !dashboardData) {
    return <LoadingSpinner fullScreen={false} />;
  }

  if (error) {
    return (
      <div className="p-8 text-center bg-white rounded-xl shadow-sm border border-red-100 my-4">
        <p className="text-red-500 font-semibold mb-2">{t('dashboard.failedToLoad')}</p>
        <p className="text-gray-500 text-sm">{error instanceof Error ? error.message : t('common.error')}</p>
      </div>
    );
  }

  return (
    <>
      <div className='w-full'>
        <DashboardStats cards={dashboardData?.cards} />
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 pt-10 gap-5'>
        <div className='col-span-1 lg:col-span-2 w-full h-full'>
          <div className="w-full h-full">
            <Chart
              title={t('dashboard.studentsEnrollment')}
              yearlyOverview={dashboardData?.charts?.yearlyOverview}
              selectedYear={selectedYear}
              onYearChange={setSelectedYear}
            />
          </div>
        </div>
        <div className='col-span-1 w-full h-full'>
          <Piechart categories={dashboardData?.charts?.courseCategories} />
        </div>
      </div>
      
      <div className='grid grid-cols-1 lg:grid-cols-3 pt-5 gap-5'>
        {/* Left Column (Charts & Notifications) */}
        <div className='col-span-1 lg:col-span-2 flex flex-col gap-5 w-full'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div className='w-full'>
              <Barchart yearlyOverview={dashboardData?.charts?.yearlyOverview} />
            </div>
            <div className='w-full'>
              <RevenueChart yearlyOverview={dashboardData?.charts?.yearlyOverview} />
            </div>
          </div>
          <div className='w-full'>
            <RecentNotif notifications={dashboardData?.recentNotifications} />
          </div>
        </div>

        {/* Right Column (Actions & Activity) */}
        <div className="col-span-1 flex flex-col gap-5 w-full">
          <QuickActions />
          <RecentActivity activities={dashboardData?.recentActivities} />
        </div>
      </div>
    </>
  )
}

export default Dashboard