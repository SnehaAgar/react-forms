import React, { useState } from 'react'

const UserProfile = () => {
	const [formData, setFormData] = React.useState({
		name: '',
		role: '',
		gender: '',
	})

	const inputChange = (e) => {
		const { name, value } = e.target
		setFormData((pre) => {
			return { ...pre, [name]: value }
		})
	}

	const submitForm = (e) => {
		e.preventDefault()
		console.log(formData)
	}

	return (
		<div className='min-h-screen flex items-center justify-center bg-gray-100'>
			<form
				className='bg-white p-6 rounded-lg shadow-md w-96'
				onSubmit={submitForm}>
				<h2 className='text-2xl font-bold mb-4 text-center'>User Profile</h2>

				{/* Name */}
				<div className='mb-4'>
					<label className='block text-sm font-medium mb-1'>Name</label>
					<input
						type='text'
						name='name'
						className='w-full border rounded px-3 py-2 focus:ring focus:ring-blue-300'
						placeholder='Enter name'
						onChange={inputChange}
					/>
				</div>

				{/* Select */}
				<div className='mb-4'>
					<label className='block text-sm font-medium mb-1'>Role</label>
					<select
						name='role'
						onChange={inputChange}
						className='w-full border rounded px-3 py-2 bg-white focus:ring focus:ring-blue-300'>
						<option value=''>Select role</option>
						<option value='admin'>Admin</option>
						<option value='trainer'>Trainer</option>
						<option value='student'>Student</option>
					</select>
				</div>

				{/* Radio Buttons */}
				<div className='mb-4'>
					<label className='block text-sm font-medium mb-2'>Gender</label>

					<div className='flex gap-4'>
						<label className='flex items-center gap-2'>
							<input
								type='radio'
								name='gender'
								value='male'
								onChange={inputChange}
								checked={formData.gender === 'male'}
							/>
							Male
						</label>

						<label className='flex items-center gap-2'>
							<input
								type='radio'
								name='gender'
								value='female'
								onChange={inputChange}
								checked={formData.gender === 'female'}
							/>
							Female
						</label>
					</div>
				</div>

				<button
					type='submit'
					className='w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700'>
					Save Profile
				</button>
			</form>
		</div>
	)
}

export default UserProfile
