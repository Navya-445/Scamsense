
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Header from '../components/Header'

function MainLayout() {
  return (
    <div className="min-h-screen bg-[#080B12] text-slate-100">
      <Sidebar />

      <div className="ml-64 min-h-screen">
        <Header />

        <main className="p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
