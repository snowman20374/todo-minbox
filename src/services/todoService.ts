import { TODOS } from '../constants/data-todo'
import { ITodo } from '../types/todo'

class TodoService {
	getTodos(): ITodo[] {
		return TODOS
	}
	createTodo(data: ITodo) {
		TODOS.push(data)
	}
}

export const todoService = new TodoService()
