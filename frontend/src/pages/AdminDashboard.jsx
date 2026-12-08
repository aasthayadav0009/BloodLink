import { useState } from 'react'
import Sidebar from '../common/Sidebar'
import BloodStock from '../common/BloodStock'

function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState('Dashboard')

  const menu = [
    { label: 'Dashboard', icon: '🏠' },
    { label: 'Manage Users', icon: '👥' },
    { label: 'Donors', icon: '💉' },
    { label: 'Patients', icon: '🧑‍⚕️' },
    { label: 'Blood Requests', icon: '📋' },
    { label: 'Blood Stock', icon: '🩸' },
    { label: 'Reports', icon: '📊' },
  ]

  // Dummy data (baad mein backend se aayega)
  const stats = [
    { title: 'Total Users', value: 248, icon: '👥' },
    { title: 'Total Donors', value: 132, icon: '💉' },
    { title: 'Total Patients', value: 116, icon: '🧑‍⚕️' },
    { title: 'Pending Requests', value: 9, icon: '⏳' },
  ]

  const requests = [
    { id: '#BL101', patient: 'Riya Shah', group: 'O+', units: 2, status: 'Pending' },
    { id: '#BL100', patient: 'Amit Patel', group: 'B+', units: 1, status: 'Approved' },
    { id: '#BL099', patient: 'Neha Mehta', group: 'A-', units: 3, status: 'Pending' },
    { id: '#BL098', patient: 'Karan Joshi', group: 'AB+', units: 1, status: 'Completed' },
    { id: '#BL097', patient: 'Pooja Desai', group: 'O-', units: 2, status: 'Rejected' },
  ]

  const stock = [
    { group: 'A+', units: 32 },
    { group: 'A-', units: 8 },
    { group: 'B+', units: 27 },
    { group: 'B-', units: 6 },
    { group: 'AB+', units: 14 },
    { group: 'AB-', units: 4 },
    { group: 'O+', units: 40 },
    { group: 'O-', units: 10 },
  ]
  const maxStock = 50

  const statusStyle = {
    Pending: 'bg-warning-soft text-warning',
    Approved: 'bg-info-soft text-info',
    Completed: 'bg-success-soft text-success',
    Rejected: 'bg-danger-soft text-danger',
  }

  return (
    <div className="min-h-screen bg-page">
      <Sidebar
        title="Admin Panel"
        menu={menu}
        activeMenu={activeMenu}
        onSelect={setActiveMenu}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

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
            <span className="hidden sm:block text-sm text-muted">Admin</span>
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-semibold">
              A
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 sm:p-6">
          {activeMenu === 'Blood Stock' ? (
            <BloodStock />
          ) : (
            <>
              <div className="mb-6 animate-fade-down">
                <h3 className="text-2xl font-bold text-heading">Admin Overview</h3>
                <p className="text-muted text-sm mt-1">
                  Manage users, blood requests and blood stock from one place.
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

              {/* Requests table + blood stock */}
              <div className="grid xl:grid-cols-3 gap-6">
                <div
                  style={{ animationDelay: '400ms' }}
                  className="xl:col-span-2 bg-card rounded-xl shadow p-5 animate-fade-up"
                >
                  <h4 className="text-lg font-semibold text-heading mb-4">Recent Blood Requests</h4>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead>
                        <tr className="text-muted border-b border-border">
                          <th className="py-2 pr-4 font-medium">ID</th>
                          <th className="py-2 pr-4 font-medium">Patient</th>
                          <th className="py-2 pr-4 font-medium">Group</th>
                          <th className="py-2 pr-4 font-medium">Units</th>
                          <th className="py-2 pr-4 font-medium">Status</th>
                          <th className="py-2 font-medium">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {requests.map((req) => (
                          <tr key={req.id} className="border-b border-border last:border-0">
                            <td className="py-3 pr-4 text-heading font-medium">{req.id}</td>
                            <td className="py-3 pr-4 text-label whitespace-nowrap">{req.patient}</td>
                            <td className="py-3 pr-4 text-primary font-semibold">{req.group}</td>
                            <td className="py-3 pr-4 text-label">{req.units}</td>
                            <td className="py-3 pr-4">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[req.status]}`}
                              >
                                {req.status}
                              </span>
                            </td>
                            <td className="py-3">
                              <div className="flex gap-2">
                                <button className="px-3 py-1 rounded-lg text-xs font-semibold bg-success-soft text-success transition hover:-translate-y-0.5">
                                  Approve
                                </button>
                                <button className="px-3 py-1 rounded-lg text-xs font-semibold bg-danger-soft text-danger transition hover:-translate-y-0.5">
                                  Reject
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div
                  style={{ animationDelay: '500ms' }}
                  className="bg-card rounded-xl shadow p-5 animate-fade-up"
                >
                  <h4 className="text-lg font-semibold text-heading mb-4">Blood Stock (Units)</h4>

                  <div className="space-y-3">
                    {stock.map((item) => (
                      <div key={item.group}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-semibold text-primary">{item.group}</span>
                          <span className="text-label">{item.units}</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-page">
                          <div
                            className="h-2 rounded-full bg-primary"
                            style={{ width: `${(item.units / maxStock) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}

export default AdminDashboard