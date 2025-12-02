function Header() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        {/* Search or breadcrumbs will go here */}
        <h2 className="text-lg font-semibold text-gray-900">Dashboard</h2>
      </div>

      <div className="flex items-center space-x-4">
        {/* Notifications, user menu, etc. will go here */}
        <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
          🔔
        </button>
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-medium">
            U
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
