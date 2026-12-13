//React hook = Special function that allows functional components to use React features without class components(useState, useEffect, useContext, etc)

//useState() = A React hook that allows the creation of  a stateful variable AND a setter function to update its value in the Virtual DOM. [name, setName]

import MyComponent from "./MyComponent"
import CounterComponent from "./CounterComponent"

function App() {
  return (
    <>
      <MyComponent></MyComponent>
      <CounterComponent></CounterComponent>
    </>
  )
}

export default App
