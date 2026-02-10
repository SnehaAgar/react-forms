import { useState } from 'react'

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    gender: '',
    skills: [],
    acceptTerms: false,
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSkillChange = (e) => {
    const { checked, value } = e.target

    setFormData((prev) => ({
      ...prev,
      skills: checked
        ? [...prev.skills, value]
        : prev.skills.filter((skill) => skill !== value),
    }))
  }

  const validate = () => {
    const errors = {}

    if (!formData.name.trim()) {
      errors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Enter a valid email'
    }

    if (!formData.role) {
      errors.role = 'Role is required'
    }

    if (!formData.gender) {
      errors.gender = 'Gender is required'
    }

    if (formData.skills.length === 0) {
      errors.skills = 'Select at least one skill'
    }

    if (!formData.acceptTerms) {
      errors.acceptTerms = 'You must accept the terms'
    }

    setErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    console.log('Form submitted:', formData)
    alert('Registration successful ')
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>
      <form
        onSubmit={handleSubmit}
        className='bg-white p-6 rounded-lg shadow-md w-105'
      >
        <h2 className='text-2xl font-bold mb-4 text-center'>Registration</h2>

        {/* Name */}
        <div className='mb-3'>
          <input
            type='text'
            name='name'
            placeholder='Name'
            value={formData.name}
            onChange={handleChange}
            className={`w-full border rounded px-3 py-2 ${
              errors.name ? 'border-red-500' : ''
            }`}
          />
          {errors.name && <p className='text-red-500 text-sm'>{errors.name}</p>}
        </div>

        {/* Email */}
        <div className='mb-3'>
          <input
            type='email'
            name='email'
            placeholder='Email'
            value={formData.email}
            onChange={handleChange}
            className={`w-full border rounded px-3 py-2 ${
              errors.email ? 'border-red-500' : ''
            }`}
          />
          {errors.email && (
            <p className='text-red-500 text-sm'>{errors.email}</p>
          )}
        </div>

        {/* Role */}
        <div className='mb-3'>
          <select
            name='role'
            value={formData.role}
            onChange={handleChange}
            className={`w-full border rounded px-3 py-2 ${
              errors.role ? 'border-red-500' : ''
            }`}
          >
            <option value=''>Select role</option>
            <option value='admin'>Admin</option>
            <option value='trainer'>Trainer</option>
            <option value='student'>Student</option>
          </select>
          {errors.role && <p className='text-red-500 text-sm'>{errors.role}</p>}
        </div>

        {/* Gender */}
        <div className='mb-3'>
          <div className='flex gap-4'>
            {['male', 'female'].map((g) => (
              <label key={g} className='flex items-center gap-2 capitalize'>
                <input
                  type='radio'
                  name='gender'
                  value={g}
                  checked={formData.gender === g}
                  onChange={handleChange}
                />
                {g}
              </label>
            ))}
          </div>
          {errors.gender && (
            <p className='text-red-500 text-sm'>{errors.gender}</p>
          )}
        </div>

        {/* Skills */}
        <div className='mb-3'>
          {['Java', 'React', 'Spring'].map((skill) => (
            <label key={skill} className='flex items-center gap-2'>
              <input
                type='checkbox'
                value={skill}
                checked={formData.skills.includes(skill)}
                onChange={handleSkillChange}
              />
              {skill}
            </label>
          ))}
          {errors.skills && (
            <p className='text-red-500 text-sm'>{errors.skills}</p>
          )}
        </div>

        {/* Terms */}
        <label className='flex items-center gap-2 mb-3'>
          <input
            type='checkbox'
            name='acceptTerms'
            checked={formData.acceptTerms}
            onChange={handleChange}
          />
          Accept terms
        </label>
        {errors.acceptTerms && (
          <p className='text-red-500 text-sm mb-2'>{errors.acceptTerms}</p>
        )}

        <button
          disabled={!formData.acceptTerms}
          className='w-full bg-blue-600 text-white py-2 rounded disabled:bg-gray-400'
        >
          Register
        </button>
      </form>
    </div>
  )
}

export default RegistrationForm
