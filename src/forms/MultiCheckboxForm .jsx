import React, { useState } from 'react'

const MultiCheckboxForm = () => {
	const skills = ['Java', 'React', 'Spring Boot', 'Docker']

	const [formData, setFormData] = React.useState({
		selectedSkills: [],
	})

	const inputChange = (e) => {
		const { checked, value } = e.target
		// let selectedSkills = []
		// if(checked) {
		// 	selectedSkills = [...formData.selectedSkills, value]
		// } else {
		// 	selectedSkills = formData.selectedSkills.filter(skill => skill !== value)
		// }
		setFormData((prev) => {
			return {
				...prev,
				selectedSkills:
					checked ?
						[...prev.selectedSkills, value]
					:	prev.selectedSkills.filter((skill) => skill !== value),
			}
		})
	}

	const submitForm = (e) => {
		e.preventDefault()
		console.log(formData.selectedSkills)
	}

	return (
		<div className='min-h-screen flex items-center justify-center bg-gray-100'>
			<form
				className='bg-white p-6 rounded-lg shadow-md w-96'
				onSubmit={submitForm}>
				<h2 className='text-xl font-bold mb-4 text-center'>Select Skills</h2>

				{skills.map((skill) => (
					<label key={skill} className='flex items-center gap-2 mb-2'>
						<input
							type='checkbox'
							onChange={inputChange}
							value={skill}
							checked={formData.selectedSkills.includes(skill)}
						/>
						{skill}
					</label>
				))}

				<button
					type='submit'
					className='w-full mt-4 bg-blue-600 text-white py-2 rounded'>
					Save
				</button>
			</form>
		</div>
	)
}

export default MultiCheckboxForm
