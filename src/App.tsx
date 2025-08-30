import './App.css'
import { Todo } from './components/Todo/Todo'
import { ITodo } from './types/todo'

export function App() {
	const data: ITodo[] = []
	return (
		<main>
			{data.map(item => (
				<div>{item.title}</div>
			))}
			<Todo />
		</main>
	)
}
