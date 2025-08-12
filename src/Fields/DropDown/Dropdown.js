export default function Dropdown({ name, options = [], onChange, value }) {
  const handleChange = (e) => {
    onChange(name, e.target.value);
  };
  return (
    <>
      <select id="options" name={name} onChange={handleChange} value={value}>
        {options.map((val, index) => {
          return (
            <option key={index} value={val}>
              {val}
            </option>
          );
        })}
      </select>
    </>
  );
}
