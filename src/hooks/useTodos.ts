import { useEffect, useState } from 'react'

import { TODOS } from '../constants/data-todo'
import { ITodo } from '../types/todo'

export function useTodos() {
	const [todos, setTodos] = useState<ITodo[]>(TODOS)

	useEffect(() => {
		setTodos(TODOS)
	}, [TODOS])

	return { todos, setTodos }
}
