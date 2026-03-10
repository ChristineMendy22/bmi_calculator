
const Input = ({ type, id, name, placeholder, value, onChange }) => {
  return (
    <input 
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className='w-full border p-2 rounded mb-4' 
      />
  )
}

export default Input
