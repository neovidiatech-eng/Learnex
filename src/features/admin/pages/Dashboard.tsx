import DashboardStats from '../components/DashboardStats'
import Chart from '../components/chart'
import Piechart from '../components/Piechart'
import Barchart from '../components/BarCharts'
import RevenueChart from '../components/RevenueChart'
import QuickActions from '../components/QuickActions'
import RecentActivity from '../components/RecentActivity'
import RecentNotif from '../components/RecentNotif'

const Dashboard = () => {
  return (
    <>
      <div className='w-full'>
        <DashboardStats />
      </div>
      <div className='grid grid-cols-1 lg:grid-cols-3 pt-10 gap-5'>
        <div className='col-span-1 lg:col-span-2 w-full h-full'>
          <div className="w-full h-full">
            <Chart />
          </div>
        </div>
        <div className='col-span-1 w-full h-full'>
          <Piechart />
        </div>
      </div>
      
      <div className='grid grid-cols-1 lg:grid-cols-3 pt-5 gap-5'>
        
        {/* Left Column (Charts & Notifications) */}
        <div className='col-span-1 lg:col-span-2 flex flex-col gap-5 w-full'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div className='w-full'>
              <Barchart />
            </div>
            <div className='w-full'>
              <RevenueChart />
            </div>
          </div>
          <div className='w-full'>
            <RecentNotif />
          </div>
        </div>

        {/* Right Column (Actions & Activity) */}
        <div className="col-span-1 flex flex-col gap-5 w-full">
          <QuickActions />
          <RecentActivity />
        </div>

      </div>
    </>

  )
}

export default Dashboard