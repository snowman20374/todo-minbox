import './styles.css'

interface ITitleProps {
	text: string
}

export function Title({ text }: ITitleProps) {
	return <h2 className='title'>{text}</h2>
}
