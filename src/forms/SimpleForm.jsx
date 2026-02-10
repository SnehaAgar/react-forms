import React from 'react'

const SimpleForm = () => {
	const [name, setName] = React.useState('')

	const nameChange = (e) => {
		const { target } = e
		setName(target.value)
	}

	return (
		<div className='min-h-screen flex items-center justify-center bg-gray-100'>
			<form className='p-6 bg-white rounded-lg shadow-md w-100'>
				<h1 className='text-2xl font-bold mb-4 text-center'>Simple Form</h1>
				<p className='my-2'>{name}</p>
				<input
					className='w-full border p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400'
					placeholder='Type your name'
					id='name'
					name='name'
					type='text'
					value={name}
					onChange={nameChange}
				/>
				<button
					type='button'
					className='w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-60'>
					Set Name
				</button>
			</form>
		</div>
	)
}

export default SimpleForm
