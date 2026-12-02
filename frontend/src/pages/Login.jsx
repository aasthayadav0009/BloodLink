import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  // ---------- TASK 2: Validation ----------
  const validate = () => {
    const newErrors = {}

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      console.log('Login data:', formData)
      alert('Login form is valid!')
    }
  }

  // ---------- TASK 1: UI ----------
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
        <div className="w-full max-w-md bg-card rounded-2xl shadow-lg p-6 sm:p-8 animate-fade-up">
          {/* Mobile/tablet par brand yahan dikhega */}
          <div className="text-center mb-6 lg:hidden animate-fade-down">
            <h1 className="text-3xl font-bold text-primary">BloodLink</h1>
            <p className="text-muted text-sm mt-1">Share Life, Give Blood</p>
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold text-heading mb-1 animate-fade-up [animation-delay:100ms]">
            Welcome back
          </h2>
          <p className="text-muted text-sm mb-5 animate-fade-up [animation-delay:150ms]">
            Login to continue
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="animate-fade-up [animation-delay:200ms]">
              <label className="block text-sm font-medium text-label mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full px-4 py-2 border rounded-lg outline-none transition focus:ring-2 focus:ring-primary-focus ${
                  errors.email ? 'border-danger' : 'border-border'
                }`}
              />
              {errors.email && (
                <p className="text-danger text-sm mt-1 animate-fade-in">{errors.email}</p>
              )}
            </div>

            <div className="animate-fade-up [animation-delay:300ms]">
              <label className="block text-sm font-medium text-label mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={`w-full px-4 py-2 border rounded-lg outline-none transition focus:ring-2 focus:ring-primary-focus ${
                  errors.password ? 'border-danger' : 'border-border'
                }`}
              />
              {errors.password && (
                <p className="text-danger text-sm mt-1 animate-fade-in">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary-hover text-on-primary font-semibold py-2 rounded-lg transition hover:-translate-y-0.5 active:scale-95 animate-fade-up [animation-delay:400ms]"
            >
              Login
            </button>
          </form>

          <p className="text-center text-sm text-muted mt-5 animate-fade-up [animation-delay:500ms]">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary font-medium hover:underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login