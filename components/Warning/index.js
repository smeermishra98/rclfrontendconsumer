import { AiFillInfoCircle } from "react-icons/ai";
export const Warning = ({ desc }) => {
  return (
    <div className="parentWarDiv">
      <div className="warning">
        <AiFillInfoCircle />
        <span>{desc}</span>
      </div>
    </div>
  )
}
