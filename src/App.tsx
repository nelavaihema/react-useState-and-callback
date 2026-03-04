import "./App.css";
// import Child from "./child to parent component/Child";
import { useState } from "react";
// type User={
// name: string,
// city: string
// }
const [state,setState]=useState(0);
const incrementCart=()=>{
  setState(state+100)
}
function App() {
  // const handleMessage = (msg: string) => {
  //   alert("hema" +msg);
  // };
// const handleMessage=(user:User)=>{
//   console.log("user recieved",user)
// }
//   return (
//     <>
//       <Child sendMessage={handleMessage} />
//     </>
//   );
<>
cart value is:{state}
<button onClick={incrementCart}>Increment</button></>
}

export default App;

