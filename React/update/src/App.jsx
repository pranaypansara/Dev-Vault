//updater function: A function passed as an argument to setState() usually. Allow for safe updates based on the previous state used with multiple state updates and asynchronous functions. Good practice to use updater function

//React hook = Special function that allows functional components to use React features without class components(useState, useEffect, useContext, etc)
//ex. setYear(arrow updater function)

import CounterComponent from "./CounterComponent";
import ObjectUpdate from "./ObjectUpdate";

function App() {
  return (
    <>
      <CounterComponent></CounterComponent>
      <ObjectUpdate></ObjectUpdate>
    </>
  );
}

export default App;
