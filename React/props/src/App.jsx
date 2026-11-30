//props: read-only properties that are shared between components. A parent component can send data to a child component. <Component key=value />

import Student from "./Students";

function App() {
  return (
    <>
      <Student name="Pranay" age={20} isStudent={true}/>
    </>
  );
}

export default App;
