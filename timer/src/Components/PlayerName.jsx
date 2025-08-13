import { useState } from "react";

export default function PlayerName() {
  const [inputName, setInputName] = useState("");
  const [name, setName] = useState("");

  function handleName(event) {
    setInputName(event.target.value);
  }
  function handleSetName() {
    setName(inputName.trim());
    setInputName("");
  }
  return (
    <div style={{ textAlign: "center" }}>
      <h4 style={{ textTransform: "capitalize" }}> Welcome {name}</h4>
      <input type="text" value={inputName} onChange={handleName} />
      <button onClick={handleSetName}>Set Name</button>
    </div>
  );
}
