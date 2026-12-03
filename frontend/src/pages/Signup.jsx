import { useState } from 'react'
import { Link } from 'react-router-dom'

function Signup() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    bloodGroup: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  // ---------- TASK 1: Registration Validation ----------
  const validate = () => {
    const newErrors = {}

    // Full Name
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Name must be at least 3 characters'
    } else if (!/^[A-Za-z\s]+$/.test(formData.fullName.trim())) {
      newErrors.fullName = 'Name can contain only letters and spaces'
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address'
    }

    // Phone
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit mobile number'
    }

    // Blood Group
    if (!formData.bloodGroup) {
      newErrors.bloodGroup = 'Please select your blood group'
    }

    // Password
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    } else if (!/(?=.*[A-Za-z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain a letter and a number'
    }

    // Confirm Password
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      console.log('Registration data:', formData)
      alert('Registration form is valid!')
    }
  }

  const inputClass = (field) =>
    `w-full px-4 py-2 border rounded-lg outline-none transition focus:ring-2 focus:ring-primary-focus ${
      errors[field] ? 'border-danger' : 'border-border'
    }`
  const labelClass = 'block text-sm font-medium text-label mb-1'
  const errorClass = 'text-danger text-sm mt-1 animate-fade-in'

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

          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="sm:col-span-2 animate-fade-up [animation-delay:200ms]">
              <label className={labelClass}>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={inputClass('fullName')}
              />
              {errors.fullName && <p className={errorClass}>{errors.fullName}</p>}
            </div>

            <div className="animate-fade-up [animation-delay:250ms]">
              <label className={labelClass}>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputClass('email')}
              />
              {errors.email && <p className={errorClass}>{errors.email}</p>}
            </div>

            <div className="animate-fade-up [animation-delay:300ms]">
              <label className={labelClass}>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                maxLength={10}
                placeholder="10-digit mobile number"
                className={inputClass('phone')}
              />
              {errors.phone && <p className={errorClass}>{errors.phone}</p>}
            </div>

            <div className="sm:col-span-2 animate-fade-up [animation-delay:350ms]">
              <label className={labelClass}>Blood Group</label>
              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                className={`${inputClass('bloodGroup')} bg-card`}
              >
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
              {errors.bloodGroup && <p className={errorClass}>{errors.bloodGroup}</p>}
            </div>

            <div className="animate-fade-up [animation-delay:400ms]">
              <label className={labelClass}>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                className={inputClass('password')}
              />
              {errors.password && <p className={errorClass}>{errors.password}</p>}
            </div>

            <div className="animate-fade-up [animation-delay:450ms]">
              <label className={labelClass}>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                className={inputClass('confirmPassword')}
              />
              {errors.confirmPassword && (
                <p className={errorClass}>{errors.confirmPassword}</p>
              )}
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