import { useEffect, useState } from 'react'

import { TODOS } from '../../constants/data-todo'
import { ITodo } from '../../types/todo'
import { TodoItem } from '../TodoItem/TodoItem'
import { TodoForm } from '../forms/TodoForm'
import { FilterButton } from '../ui/FilterButton'
import { Title } from '../ui/Title'

import './style.css'

export enum FilterState {
	all,
	active,
	completed
}

export function Todo() {
	const [filterState, setFilterState] = useState<FilterState>(FilterState.all)
	const [todos, setTodos] = useState<ITodo[]>(TODOS)
	const [filterTodos, setFilterTodos] = useState<ITodo[]>(todos)

	useEffect(() => {
		setFilterTodos(todos)
		handleFilter(filterState)
	}, [todos])

	const handleFilter = (state: FilterState = FilterState.all) => {
		switch (state) {
			case FilterState.all:
				setFilterTodos(todos)
				break

			case FilterState.active:
				setFilterTodos(todos.filter(item => !item.completed))
				break

			case FilterState.completed:
				setFilterTodos(todos.filter(item => item.completed))
				break
		}
		setFilterState(state)
	}

	const handleClearCompleted = () => {
		setTodos(todos.filter(item => !item.completed))
	}

	return (
		<div className='container'>
			<div className='todo'>
				<Title text='todos' />
				<div className='todo__card'>
					<TodoForm
						data={todos}
						setData={setTodos}
					/>
					<div className='todo__items'>
						{filterTodos.map((item, key) => (
							<TodoItem
								key={key}
								todo={item}
								/* change to Redux or Tanstack query */
								todos={todos}
								setData={setTodos}
							/>
						))}
					</div>
					<div className='todo__settings'>
						<span>
							{todos.filter(item => !item.completed).length} items left
						</span>
						<div className='todo__filters'>
							<FilterButton
								active={filterState === FilterState.all}
								onClick={() => handleFilter(FilterState.all)}
								text='All'
							/>
							<FilterButton
								active={filterState === FilterState.active}
								onClick={() => handleFilter(FilterState.active)}
								text='Active'
							/>
							<FilterButton
								active={filterState === FilterState.completed}
								onClick={() => handleFilter(FilterState.completed)}
								text='Completed'
							/>
						</div>
						<button onClick={handleClearCompleted}>Clear completed</button>
					</div>
				</div>
			</div>
		</div>
	)
}
