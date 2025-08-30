import { ITodo } from '../../types/todo'

import './style.css'

interface ITodoItemProps {
	todo: ITodo

	todos: ITodo[]
	setData: React.Dispatch<React.SetStateAction<ITodo[]>>
}

export function TodoItem({ todo, todos, setData }: ITodoItemProps) {
	const handleChangeState = () => {
		const data = todos.map(item => {
			if (item === todo) item.completed = !item.completed
			return item
		})
		setData(data)
	}

	const handleRemove = () => {
		const data = todos.filter(item => item !== todo)
		setData(data)
	}

	return (
		<div className='todo__item'>
			<div className='todo__header'>
				<div
					className='icon'
					onClick={handleChangeState}
				>
					{todo.completed ? <>&#10003;</> : ''}
				</div>
				<h3 className={todo.completed ? 'completed' : ''}>{todo.title}</h3>
				<div
					className='icon'
					onClick={handleRemove}
				>
					&#10005;
				</div>
			</div>
			<p>{todo.description}</p>
		</div>
	)
}
