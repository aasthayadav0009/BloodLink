import { Link } from 'react-router-dom'

function Sidebar({ title, menu, activeMenu, onSelect, isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-overlay z-30 lg:hidden animate-fade-in"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-card shadow-lg z-40 flex flex-col transform transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-6 py-5 border-b border-border">
          <h1 className="text-2xl font-bold text-primary">🩸 BloodLink</h1>
          <p className="text-muted text-xs mt-1">{title}</p>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menu.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                onSelect(item.label)
                onClose()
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
    </>
  )
}

export default Sidebar