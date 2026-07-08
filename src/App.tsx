import { useState } from "react";
import "./styles.css";
import { Counter } from "./components/count";
import { SumButton } from "./components/sumbutton";

export default function App() {
  const [num, setNum] = useState(0);

  const handleButtonClick = (sumNumber) => {
    if (sumNumber === 0) {
      setNum(0);
    } else {
      setNum(num + sumNumber);
    }
  };

  return (
    <div className="counter">
      <div>
        <Counter num={num} />
      </div>

      <div className="buttonContainer">
        <SumButton value={-10} lavel="-10" onClick={handleButtonClick} />
        <SumButton value={-1} lavel="-1" onClick={handleButtonClick} />
        <SumButton value={0} lavel="0" onClick={handleButtonClick} />
        <SumButton value={1} lavel="+1" onClick={handleButtonClick} />
        <SumButton value={10} lavel="+10" onClick={handleButtonClick} />
      </div>
    </div>
  );
}
