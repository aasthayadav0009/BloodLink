import { useState } from 'react'

// Dummy data (baad mein backend se aayega)
const defaultUser = {
  fullName: 'Riya Shah',
  email: 'riya@example.com',
  phone: '9876543210',
  bloodGroup: 'O+',
  city: 'Mumbai',
}

function Profile({ user = defaultUser, role = 'Patient' }) {
  const [profile, setProfile] = useState(user)
  const [formData, setFormData] = useState(user)
  const [isEditing, setIsEditing] = useState(false)
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  const handleEdit = () => {
    setFormData(profile)
    setErrors({})
    setSaved(false)
    setIsEditing(true)
  }

  const handleCancel = () => {
    setErrors({})
    setIsEditing(false)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Name must be at least 3 characters'
    } else if (!/^[A-Za-z\s]+$/.test(formData.fullName.trim())) {
      newErrors.fullName = 'Name can contain only letters and spaces'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit mobile number'
    }

    if (!formData.bloodGroup) {
      newErrors.bloodGroup = 'Please select your blood group'
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required'
    }

    return newErrors
  }

  const handleSave = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      setProfile(formData)
      setIsEditing(false)
      setSaved(true)
    }
  }

  const details = [
    { label: 'Full Name', value: profile.fullName, icon: '👤' },
    { label: 'Email', value: profile.email, icon: '✉️' },
    { label: 'Phone Number', value: profile.phone, icon: '📞' },
    { label: 'Blood Group', value: profile.bloodGroup, icon: '🩸' },
    { label: 'City', value: profile.city, icon: '📍' },
  ]

  const inputClass = (field) =>
    `w-full px-4 py-2 border rounded-lg outline-none transition focus:ring-2 focus:ring-primary-focus ${
      errors[field] ? 'border-danger' : 'border-border'
    }`
  const labelClass = 'block text-sm font-medium text-label mb-1'
  const errorClass = 'text-danger text-sm mt-1 animate-fade-in'

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Profile header card */}
      <div className="bg-card rounded-xl shadow p-6 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left animate-fade-down">
        <div className="w-24 h-24 rounded-full bg-primary text-on-primary text-4xl font-bold flex items-center justify-center shrink-0">
          {profile.fullName.charAt(0).toUpperCase()}
        </div>

        <div className="flex-1">
          <h2 className="text-2xl font-bold text-heading">{profile.fullName}</h2>
          <p className="text-muted text-sm mt-1">{profile.email}</p>
          <span className="inline-block mt-3 bg-page text-primary text-sm font-semibold px-4 py-1 rounded-full">
            {role}
          </span>
        </div>

        <div className="w-20 h-20 rounded-full bg-page text-primary text-2xl font-bold flex flex-col items-center justify-center animate-float">
          {profile.bloodGroup}
          <span className="text-muted text-[10px] font-medium">Blood</span>
        </div>
      </div>

      {/* Success message */}
      {saved && (
        <div className="bg-success-soft text-success font-medium rounded-lg px-4 py-3 animate-fade-in">
          ✅ Profile updated successfully
        </div>
      )}

      {/* Details card */}
      <div className="bg-card rounded-xl shadow p-6 animate-fade-up [animation-delay:150ms]">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-heading">
            {isEditing ? 'Edit Profile' : 'Profile Details'}
          </h3>

          {!isEditing && (
            <button
              onClick={handleEdit}
              className="bg-primary hover:bg-primary-hover text-on-primary text-sm font-semibold px-4 py-2 rounded-lg transition hover:-translate-y-0.5 active:scale-95"
            >
              ✏️ Edit Profile
            </button>
          )}
        </div>

        {!isEditing ? (
          /* ---------- View mode ---------- */
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {details.map((item, index) => (
              <div
                key={item.label}
                style={{ animationDelay: `${index * 80}ms` }}
                className="flex items-center gap-3 bg-page rounded-lg p-4 animate-fade-up"
              >
                <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-xl">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-muted text-xs">{item.label}</p>
                  <p className="text-heading font-semibold truncate">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* ---------- Edit mode ---------- */
          <form
            onSubmit={handleSave}
            noValidate
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in"
          >
            <div className="sm:col-span-2">
              <label className={labelClass}>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className={inputClass('fullName')}
              />
              {errors.fullName && <p className={errorClass}>{errors.fullName}</p>}
            </div>

            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                value={formData.email}
                disabled
                className="w-full px-4 py-2 border border-border rounded-lg bg-page text-muted cursor-not-allowed"
              />
            </div>

            <div>
              <label className={labelClass}>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                maxLength={10}
                className={inputClass('phone')}
              />
              {errors.phone && <p className={errorClass}>{errors.phone}</p>}
            </div>

            <div>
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

            <div>
              <label className={labelClass}>City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className={inputClass('city')}
              />
              {errors.city && <p className={errorClass}>{errors.city}</p>}
            </div>

            <div className="sm:col-span-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-2">
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-2 rounded-lg border border-border text-label font-semibold transition hover:bg-page active:scale-95"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-lg bg-primary hover:bg-primary-hover text-on-primary font-semibold transition hover:-translate-y-0.5 active:scale-95"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default Profile