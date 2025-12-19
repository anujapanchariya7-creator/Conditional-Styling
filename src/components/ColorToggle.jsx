import { useState } from "react";

function ColorToggle() {
  const [isRed, setIsRed] = useState(true);

  const boxStyle = {
    width: "200px",
    padding: "20px",
    color: "white",
    textAlign: "center",
    marginBottom: "10px",
    backgroundColor: isRed ? "red" : "blue",
  };

  return (
    <div>
      <div style={boxStyle}>
        Color Toggle Box
      </div>

      <button onClick={() => setIsRed(!isRed)}>
        Toggle Color
      </button>
    </div>
  );
}

export default ColorToggle;
