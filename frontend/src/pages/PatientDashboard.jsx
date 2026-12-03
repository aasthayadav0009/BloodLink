import { useState } from 'react'
import { Link } from 'react-router-dom'

function PatientDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState('Dashboard')

  const menu = [
    { label: 'Dashboard', icon: '🏠' },
    { label: 'Request Blood', icon: '🩸' },
    { label: 'My Requests', icon: '📋' },
    { label: 'Find Donors', icon: '🔍' },
    { label: 'Profile', icon: '👤' },
  ]

  // Dummy data (baad mein backend se aayega)
  const stats = [
    { title: 'Total Requests', value: 12, icon: '📋' },
    { title: 'Pending', value: 3, icon: '⏳' },
    { title: 'Approved', value: 5, icon: '✅' },
    { title: 'Completed', value: 4, icon: '🎉' },
  ]

  const requests = [
    { id: '#BL101', group: 'O+', units: 2, date: '01 Dec 2026', status: 'Pending' },
    { id: '#BL098', group: 'O+', units: 1, date: '28 Nov 2026', status: 'Approved' },
    { id: '#BL087', group: 'A-', units: 3, date: '20 Nov 2026', status: 'Completed' },
    { id: '#BL075', group: 'O+', units: 1, date: '12 Nov 2026', status: 'Rejected' },
  ]

  const statusStyle = {
    Pending: 'bg-warning-soft text-warning',
    Approved: 'bg-info-soft text-info',
    Completed: 'bg-success-soft text-success',
    Rejected: 'bg-danger-soft text-danger',
  }

  return (
    <div className="min-h-screen bg-page">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-overlay z-30 lg:hidden animate-fade-in"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-card shadow-lg z-40 flex flex-col transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-6 py-5 border-b border-border">
          <h1 className="text-2xl font-bold text-primary">🩸 BloodLink</h1>
          <p className="text-muted text-xs mt-1">Patient Panel</p>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menu.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setActiveMenu(item.label)
                setSidebarOpen(false)
              }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-left font-medium transition ${
                activeMenu === item.label
                  ? 'bg-primary text-on-primary'
                  : 'text-label hover:bg-page'
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <Link
            to="/login"
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium text-danger hover:bg-danger-soft transition"
          >
            <span>🚪</span>
            Logout
          </Link>
        </div>
      </aside>

      {/* Main area */}
      <div className="lg:ml-64">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-card shadow-sm px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-2xl text-heading"
              aria-label="Open menu"
            >
              ☰
            </button>
            <h2 className="text-lg sm:text-xl font-semibold text-heading">{activeMenu}</h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block text-sm text-muted">Patient</span>
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-semibold">
              P
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 sm:p-6">
          <div className="mb-6 animate-fade-down">
            <h3 className="text-2xl font-bold text-heading">Welcome back 👋</h3>
            <p className="text-muted text-sm mt-1">
              Here is a quick look at your blood requests.
            </p>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            {stats.map((item, index) => (
              <div
                key={item.title}
                style={{ animationDelay: `${index * 100}ms` }}
                className="bg-card rounded-xl shadow p-5 flex items-center justify-between transition hover:-translate-y-1 hover:shadow-lg animate-fade-up"
              >
                <div>
                  <p className="text-muted text-sm">{item.title}</p>
                  <p className="text-3xl font-bold text-heading mt-1">{item.value}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-page flex items-center justify-center text-2xl">
                  {item.icon}
                </div>
              </div>
            ))}
          </div>

          {/* Requests table + side cards */}
          <div className="grid lg:grid-cols-3 gap-6">
            <div
              style={{ animationDelay: '400ms' }}
              className="lg:col-span-2 bg-card rounded-xl shadow p-5 animate-fade-up"
            >
              <h4 className="text-lg font-semibold text-heading mb-4">Recent Requests</h4>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="text-muted border-b border-border">
                      <th className="py-2 pr-4 font-medium">Request ID</th>
                      <th className="py-2 pr-4 font-medium">Blood Group</th>
                      <th className="py-2 pr-4 font-medium">Units</th>
                      <th className="py-2 pr-4 font-medium">Date</th>
                      <th className="py-2 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map((req) => (
                      <tr key={req.id} className="border-b border-border last:border-0">
                        <td className="py-3 pr-4 text-heading font-medium">{req.id}</td>
                        <td className="py-3 pr-4 text-primary font-semibold">{req.group}</td>
                        <td className="py-3 pr-4 text-label">{req.units}</td>
                        <td className="py-3 pr-4 text-label whitespace-nowrap">{req.date}</td>
                        <td className="py-3">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[req.status]}`}
                          >
                            {req.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-6">
              <div
                style={{ animationDelay: '500ms' }}
                className="bg-primary text-on-primary rounded-xl shadow p-5 animate-fade-up"
              >
                <h4 className="text-lg font-semibold">Need blood urgently?</h4>
                <p className="text-on-primary-soft text-sm mt-2">
                  Create a new request and nearby donors will be notified.
                </p>
                <button className="mt-4 w-full bg-card text-primary font-semibold py-2 rounded-lg transition hover:-translate-y-0.5 active:scale-95">
                  Request Blood
                </button>
              </div>

              <div
                style={{ animationDelay: '600ms' }}
                className="bg-card rounded-xl shadow p-5 animate-fade-up"
              >
                <h4 className="text-lg font-semibold text-heading">My Blood Group</h4>
                <div className="mt-3 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-page text-primary text-2xl font-bold flex items-center justify-center animate-float">
                    O+
                  </div>
                  <p className="text-muted text-sm">
                    Keep your profile updated so donors can find you easily.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default PatientDashboard