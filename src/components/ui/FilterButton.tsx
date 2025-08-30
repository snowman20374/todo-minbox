interface IFilterButtonProps {
	active: boolean
	text: string
	onClick: () => void
}

export function FilterButton({ active, text, onClick }: IFilterButtonProps) {
	return (
		<button
			className={active ? 'active' : ''}
			onClick={onClick}
		>
			{text}
		</button>
	)
}
