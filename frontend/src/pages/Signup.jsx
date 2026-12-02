import { Link } from 'react-router-dom'

function Signup() {
  const inputClass =
    'w-full px-4 py-2 border border-border rounded-lg outline-none transition focus:ring-2 focus:ring-primary-focus'
  const labelClass = 'block text-sm font-medium text-label mb-1'

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-page">
      {/* Left banner (sirf bade screen par) */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-primary text-on-primary px-12 text-center">
        <div className="text-7xl animate-float">🩸</div>

        <h1 className="text-5xl font-bold mt-6 animate-fade-down">BloodLink</h1>

        <p className="text-xl mt-3 text-on-primary-soft animate-fade-up [animation-delay:200ms]">
          Share Life, Give Blood
        </p>

        <p className="mt-6 max-w-sm text-on-primary-soft animate-fade-up [animation-delay:400ms]">
          Connect with blood donors and people in need, quickly and easily. One
          donation can save up to three lives.
        </p>
      </div>

      {/* Right form */}
      <div className="flex items-center justify-center px-4 py-8 sm:px-8">
        <div className="w-full max-w-lg bg-card rounded-2xl shadow-lg p-6 sm:p-8 animate-fade-up">
          {/* Mobile/tablet par brand yahan dikhega */}
          <div className="text-center mb-6 lg:hidden animate-fade-down">
            <h1 className="text-3xl font-bold text-primary">BloodLink</h1>
            <p className="text-muted text-sm mt-1">Share Life, Give Blood</p>
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold text-heading mb-1 animate-fade-up [animation-delay:100ms]">
            Create Account
          </h2>
          <p className="text-muted text-sm mb-5 animate-fade-up [animation-delay:150ms]">
            Join BloodLink and start saving lives
          </p>

          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 animate-fade-up [animation-delay:200ms]">
              <label className={labelClass}>Full Name</label>
              <input type="text" placeholder="Enter your full name" className={inputClass} />
            </div>

            <div className="animate-fade-up [animation-delay:250ms]">
              <label className={labelClass}>Email</label>
              <input type="email" placeholder="you@example.com" className={inputClass} />
            </div>

            <div className="animate-fade-up [animation-delay:300ms]">
              <label className={labelClass}>Phone Number</label>
              <input type="tel" placeholder="10-digit mobile number" className={inputClass} />
            </div>

            <div className="sm:col-span-2 animate-fade-up [animation-delay:350ms]">
              <label className={labelClass}>Blood Group</label>
              <select className={`${inputClass} bg-card`}>
                <option value="">Select blood group</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>AB+</option>
                <option>AB-</option>
                <option>O+</option>
                <option>O-</option>
              </select>
            </div>

            <div className="animate-fade-up [animation-delay:400ms]">
              <label className={labelClass}>Password</label>
              <input type="password" placeholder="Create a password" className={inputClass} />
            </div>

            <div className="animate-fade-up [animation-delay:450ms]">
              <label className={labelClass}>Confirm Password</label>
              <input type="password" placeholder="Re-enter your password" className={inputClass} />
            </div>

            <button
              type="submit"
              className="sm:col-span-2 w-full bg-primary hover:bg-primary-hover text-on-primary font-semibold py-2 rounded-lg transition hover:-translate-y-0.5 active:scale-95 animate-fade-up [animation-delay:550ms]"
            >
              Register
            </button>
          </form>

          <p className="text-center text-sm text-muted mt-5 animate-fade-up [animation-delay:650ms]">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signup