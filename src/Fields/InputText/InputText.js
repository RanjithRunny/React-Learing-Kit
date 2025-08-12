// export default function InputText({ name, value, onChange, type, label, id }) {
//   return (
//     <>
//       <input
//         type="text"
//         value={value}
//         name={name}
//         onChange={(e) => onChange(name, e.target.value)}
//       />
//     </>
//   );
// }

// InputText.js
export default function InputText({ name, value = "", onChange }) {
  return (
    <input
      type="text"
      name={name}
      value={value}
      onChange={(e) => onChange(name, e.target.value)}
    />
  );
}
