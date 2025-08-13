import { useState } from "react";

export default function TimerBox({ level, time }) {
  const [timerId, setTimerId] = useState(null);
  const [handler, setHandler] = useState(false);

  function handleTimer() {
    setHandler(true);
    const id = setTimeout(() => {
      console.log(`you can not completed your task within ${time} seconds`);
      setHandler(false);
      setTimerId(null);
    }, time * 1000);

    setTimerId(id);
  }

  function handleStop() {
    clearTimeout(timerId);
    setHandler(false);
    setTimerId(null);
    console.log(`your task is completed within  ${time} seconds`);
  }

  return (
    <div
      style={{
        border: "2px solid black",
        margin: "15px",
        width: "150px",
        height: "150px",
        padding: "10px",
        backgroundColor: "#8accdb",
      }}>
      <h3>{level}</h3>
      <p>{time} Seconds</p>
      <button
        style={{
          border: "none",
          borderRadius: "3px",
          backgroundColor: "#d5db8a",
          cursor: "pointer",
          height: "2rem",
        }}
        onClick={handler ? handleStop : handleTimer}>
        {handler ? "Stop Challenge" : "Start Challenge"}
      </button>
      <p>{handler ? "Timer Active" : "Timer Inactive"}</p>
    </div>
  );
}
