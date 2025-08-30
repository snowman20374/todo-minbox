import { useForm } from 'react-hook-form'

import { ITodo } from '../../types/todo'

import './styles.css'

interface ITodoFormProps {
	data: ITodo[]
	setData: React.Dispatch<React.SetStateAction<ITodo[]>>
}

export function TodoForm({ data, setData }: ITodoFormProps) {
	const {
		register,
		reset,
		handleSubmit,
		formState: { errors }
	} = useForm<ITodo>()

	const OnSubmit = (item: ITodo) => {
		setData([...data, item])
		reset({
			title: '',
			description: ''
		})
	}

	return (
		<form onSubmit={handleSubmit(OnSubmit)}>
			<div>
				<input
					placeholder='Todo title'
					type='text'
					{...register('title', { required: true })}
				/>
				{errors.title && <span>Can not be null</span>}
			</div>

			<div>
				<input
					placeholder='Todo description'
					type='text'
					{...register('description', { required: true })}
				/>
				{errors.description && <span>Can not be null</span>}
			</div>
			<button>Add</button>
		</form>
	)
}
