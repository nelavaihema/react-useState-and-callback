import "./App.css";
import { useState } from "react";
import Increment from "./usestate componenet/increment";

function App() {
  const [state, setState] = useState(0);

  const incrementCart = () => {
    setState(state + 100);
  };

  return (
    <>
      <h2>Cart value is: {state}</h2>
      <Increment incrementCart={incrementCart} />
    </>
  );
}

export default App;


