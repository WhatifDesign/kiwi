import { Routes, Route } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

// Placeholder pages - we'll build these based on your Figma designs
const DashboardHome = () => (
  <div className="p-6">
    <h1 className="text-2xl font-bold">Dashboard Home</h1>
    <p className="mt-2 text-gray-600">This will be built based on your Figma designs</p>
  </div>
)

function DashboardLayout() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            {/* Add more routes as we build the screens */}
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
