import TimerBox from "./TimerBox";

export default function GameBox() {
  return (
    <div
      style={{
        textAlign: "center",
        display: "flex",
        justifyContent: "center",
        border: "2px solid black",
        marginTop: "20px",
        width: "55rem",
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        backgroundColor: "#8a98db",
      }}>
      <TimerBox level="Easy" time={1} />
      <TimerBox level=" Not Easy" time={5} />
      <TimerBox level="Getting Tough" time={10} />
      <TimerBox level="Pros Only" time={15} />
    </div>
  );
}
