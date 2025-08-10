export const FieldError = ({text}) => text?.length ? <span
style={{
  color: "red",
  marginBottom: "12px",
  fontSize: "13px",
  bottom: "-15px",
}}
>{text}</span>:''