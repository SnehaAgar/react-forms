import React, { useState } from 'react'

const LoginForm = () => {
	const [formData, setFormData] = React.useState({
		email: '',
		password: '',
	})

	const inputChange = (e) => {
		const { value, name } = e.target
		setFormData((prevData) => {
			return { ...prevData, [name]: value }
		})
	}

	// const emailChange = (e) => {
	// 	const { value } = e.target
	// 	setFormData((prevData) => {
	// 		return { ...prevData, email: value }
	// 	})
	// }

	// const passwordChange = (e) => {
	// 	const { value } = e.target
	// 	setFormData((prevData) => {
	// 		return { ...prevData, password: value }
	// 	})
	// }

	const submitForm = (e) => {
		e.preventDefault()
		console.log(formData)
	}

	return (
		<div className='min-h-screen flex items-center justify-center bg-gray-100'>
			<form
				className='bg-white p-6 rounded-lg shadow-md w-96'
				onSubmit={submitForm}>
				<h2 className='text-2xl font-bold mb-4 text-center'>Login</h2>

				<div className='mb-4'>
					<label className='block text-sm font-medium mb-1'>Email</label>
					<input
						type='email'
						name='email'
						className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring
							 focus:ring-blue-300'
						placeholder='Enter email'
						value={formData.email}
						onChange={inputChange}
					/>
				</div>

				<div className='mb-4'>
					<label className='block text-sm font-medium mb-1'>Password</label>
					<input
						type='password'
						name='password'
						className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring 
							focus:ring-blue-300'
						placeholder='Enter password'
						value={formData.password}
						onChange={inputChange}
					/>
				</div>

				<button
					type='submit'
					className='w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition'>
					Login
				</button>
			</form>
		</div>
	)
}

export default LoginForm
