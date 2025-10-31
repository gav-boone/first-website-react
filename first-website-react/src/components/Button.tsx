import { MouseEvent } from 'react'
interface Props {
    displayText: string;
    onClick: (e:MouseEvent) => void
}
const Button = ({ displayText, onClick }:Props) => {
  return (
    <button type="button" className="btn btn-primary" onClick={onClick}>{displayText}</button>
  )
}

export default Button