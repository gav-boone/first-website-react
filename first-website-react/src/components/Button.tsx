import { MouseEvent } from "react";
interface Props {
  displayText: string;
  onClick: () => void;
  color: string;
}
const Button = ({ displayText, onClick, color }: Props) => {
  return (
    <button type="button" className={"btn btn-" + color} onClick={onClick}>
      {displayText}
    </button>
  );
};

export default Button;
