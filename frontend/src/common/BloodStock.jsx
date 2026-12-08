import { useState } from 'react'

// Dummy data (baad mein backend se aayega)
const initialStock = [
  { id: 1, group: 'A+', units: 32, updated: '05 Dec 2026' },
  { id: 2, group: 'A-', units: 8, updated: '06 Dec 2026' },
  { id: 3, group: 'B+', units: 27, updated: '05 Dec 2026' },
  { id: 4, group: 'B-', units: 6, updated: '04 Dec 2026' },
  { id: 5, group: 'AB+', units: 14, updated: '06 Dec 2026' },
  { id: 6, group: 'AB-', units: 4, updated: '03 Dec 2026' },
  { id: 7, group: 'O+', units: 40, updated: '07 Dec 2026' },
  { id: 8, group: 'O-', units: 10, updated: '07 Dec 2026' },
]

const MAX_STOCK = 50

// Units ke hisaab se status
const getStatus = (units) => {
  if (units >= 20) return 'Available'
  if (units >= 10) return 'Low'
  return 'Critical'
}

const statusStyle = {
  Available: 'bg-success-soft text-success',
  Low: 'bg-warning-soft text-warning',
  Critical: 'bg-danger-soft text-danger',
}

const barStyle = {
  Available: 'bg-success',
  Low: 'bg-warning',
  Critical: 'bg-danger',
}

function BloodStock() {
  const [stock, setStock] = useState(initialStock)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortKey, setSortKey] = useState('group') // 'group' ya 'units'
  const [sortOrder, setSortOrder] = useState('asc') // 'asc' ya 'desc'

  const today = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

  // + / - button: units badlo (0 se neeche nahi jayega)
  const handleUnits = (id, change) => {
    setStock(
      stock.map((item) =>
        item.id === id
          ? { ...item, units: Math.max(0, item.units + change), updated: today }
          : item
      )
    )
  }

  // Header par click: same column par order ulta, naye column par asc
  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortOrder('asc')
    }
  }

  const sortArrow = (key) => (sortKey === key ? (sortOrder === 'asc' ? ' ↑' : ' ↓') : '')

  // Summary cards ke numbers (poore stock se)
  const totalUnits = stock.reduce((sum, item) => sum + item.units, 0)
  const countByStatus = (status) =>
    stock.filter((item) => getStatus(item.units) === status).length

  const summary = [
    { title: 'Total Units', value: totalUnits, icon: '🩸' },
    { title: 'Available Groups', value: countByStatus('Available'), icon: '✅' },
    { title: 'Low Stock', value: countByStatus('Low'), icon: '⚠️' },
    { title: 'Critical', value: countByStatus('Critical'), icon: '🚨' },
  ]

  // Search + filter + sort
  const visibleStock = stock
    .filter((item) => item.group.toLowerCase().includes(search.trim().toLowerCase()))
    .filter((item) => statusFilter === 'All' || getStatus(item.units) === statusFilter)
    .sort((a, b) => {
      const result = sortKey === 'units' ? a.units - b.units : a.group.localeCompare(b.group)
      return sortOrder === 'asc' ? result : -result
    })

  return (
    <div>
      <div className="mb-6 animate-fade-down">
        <h3 className="text-2xl font-bold text-heading">Blood Stock</h3>
        <p className="text-muted text-sm mt-1">
          Track available units of every blood group.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {summary.map((item, index) => (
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

      {/* Table card */}
      <div className="bg-card rounded-xl shadow p-5 animate-fade-up [animation-delay:400ms]">
        {/* Search + filter */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-4">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blood group (e.g. O+)"
            className="w-full sm:max-w-xs px-4 py-2 border border-border rounded-lg outline-none transition focus:ring-2 focus:ring-primary-focus"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:w-48 px-4 py-2 border border-border rounded-lg outline-none bg-card transition focus:ring-2 focus:ring-primary-focus"
          >
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Low">Low</option>
            <option value="Critical">Critical</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="text-muted border-b border-border">
                <th className="py-3 pr-4 font-medium">Sr No.</th>
                <th
                  onClick={() => handleSort('group')}
                  className="py-3 pr-4 font-medium cursor-pointer select-none hover:text-primary"
                >
                  Blood Group{sortArrow('group')}
                </th>
                <th
                  onClick={() => handleSort('units')}
                  className="py-3 pr-4 font-medium cursor-pointer select-none hover:text-primary"
                >
                  Units{sortArrow('units')}
                </th>
                <th className="py-3 pr-4 font-medium min-w-32">Stock Level</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium whitespace-nowrap">Last Updated</th>
                <th className="py-3 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {visibleStock.map((item, index) => {
                const status = getStatus(item.units)
                return (
                  <tr
                    key={item.id}
                    className="border-b border-border last:border-0 transition hover:bg-page"
                  >
                    <td className="py-3 pr-4 text-label">{index + 1}</td>
                    <td className="py-3 pr-4 text-primary font-bold text-base">{item.group}</td>
                    <td className="py-3 pr-4 text-heading font-semibold">{item.units}</td>
                    <td className="py-3 pr-4">
                      <div className="w-full h-2 rounded-full bg-page">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${barStyle[status]}`}
                          style={{ width: `${Math.min(100, (item.units / MAX_STOCK) * 100)}%` }}
                        ></div>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[status]}`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-label whitespace-nowrap">{item.updated}</td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleUnits(item.id, -1)}
                          disabled={item.units === 0}
                          aria-label={`Remove one unit of ${item.group}`}
                          className="w-8 h-8 rounded-lg bg-danger-soft text-danger font-bold transition hover:-translate-y-0.5 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          −
                        </button>
                        <button
                          onClick={() => handleUnits(item.id, 1)}
                          aria-label={`Add one unit of ${item.group}`}
                          className="w-8 h-8 rounded-lg bg-success-soft text-success font-bold transition hover:-translate-y-0.5 active:scale-95"
                        >
                          +
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}

              {visibleStock.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-muted animate-fade-in">
                    No blood group found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default BloodStock