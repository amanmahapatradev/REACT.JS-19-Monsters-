
const Button = ({ label,onClick, disabled }:{ label: string; onClick: () => void;  disabled: boolean}) => {
return (
    <div>
        <button style={{color:"Black"}} onClick={onClick} disabled={disabled}>{ label }</button>
    </div>
)
}

export default Button