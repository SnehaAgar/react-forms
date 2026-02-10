import React, { useState } from 'react'

const SingleCheckboxForm = () => {
	const [formData, setFormData] = React.useState({
		email: '',
		acceptTerms: false,
	})

	const inputChange = (e) => {
		const { name, value, type, checked } = e.target
		// if (type === 'checkbox') {
		// 	setFormData((prevData) => {
		// 		return { ...prevData, [name]: checked }
		// 	})
		// } else {
		// 	setFormData((prevData) => {
		// 		return { ...prevData, [name]: value }
		// 	})
		// }

		setFormData((prevData) => {
			return { ...prevData, [name]: type === "checkbox" ? checked : value }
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
				<h2 className='text-xl font-bold mb-4 text-center'>Subscribe</h2>

				<input
					type='email'
					name='email'
					className='w-full border rounded px-3 py-2 mb-4'
					placeholder='Email'
					value={formData.email}
					onChange={inputChange}
				/>

				<label className='flex items-center gap-2 mb-4'>
					<input
						type='checkbox'
						name='acceptTerms'
						checked={formData.acceptTerms}
						onChange={inputChange}
					/>
					I accept the terms & conditions
				</label>

				<button
					disabled={!formData.acceptTerms}
					className='w-full bg-blue-600 text-white py-2 rounded disabled:bg-gray-400'>
					Submit
				</button>
			</form>
		</div>
	)
}

export default SingleCheckboxForm
