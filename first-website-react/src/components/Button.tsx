import { MouseEvent } from "react";
interface Props {
  color: string;
  displayText: string;
  onClick: () => void;
}
const Button = ({ displayText, onClick, color }: Props) => {
  return (
    <button type="button" className={"btn btn-" + color} onClick={onClick}>
      {displayText}
    </button>
  );
};

export default Button;
