
import React, { useEffect, useState } from 'react';
// event argument type in react TS ?
// Common Event Types in React + TypeScript
// Event Type	React TypeScript Type
// Generic event	React.SyntheticEvent<T>
// Form input change	React.ChangeEvent<HTMLInputElement>
// Textarea change	React.ChangeEvent<HTMLTextAreaElement>
// Select change	React.ChangeEvent<HTMLSelectElement>
// Button click	React.MouseEvent<HTMLButtonElement>
// Div click	React.MouseEvent<HTMLDivElement>
// Form submit	React.FormEvent<HTMLFormElement>
// Keyboard event	React.KeyboardEvent<HTMLInputElement>
// Mouse event	React.MouseEvent<HTMLElement>
// Focus event	React.FocusEvent<HTMLInputElement>
const App = () => {
  const [name, setName] = useState<string>(() => {
    const savedName = localStorage.getItem("name");
    return savedName ? JSON.parse(savedName) : "";
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value)
  }

  const handleClear = () => {
    setName("");
  }

  useEffect(() => {
    localStorage.setItem("name", JSON.stringify(name));
  }, [name]);
  // لما تتغير قيمة حدث هذه الدالة او شغلها كلما الاسم يتغير
  return (
    <div>
      <h1>Your Name : {name}</h1>
      <input value={name} onChange={handleChange} placeholder='Input Your Name' />
      <button onClick={handleClear}>Clear</button>
    </div>
  );
};

export default App;