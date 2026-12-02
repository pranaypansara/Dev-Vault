//props: read-only properties that are shared between components. A parent component can send data to a child component. <Component key=value />

//propTypes: a mechanism that ensures that the passed value is the correct datatype.

//NOTE: propTypes are no longer available in newer React, use TypeScript dataTypes or zod validation to replace that

//default-prop: if a prop value is not passed in the component, use a default value. destructure the prop to use it, like in the Worker component here.

//conditional rendering: allows you to control what gets rendered in your application based on certain conditions

import Student from "./Students";
import Worker from "./Worker";
import UserGreeting from "./UserGreeting";

function App() {
  return (
    <>
      <UserGreeting isLoggedIn={true} username="Mediocre" />

      <Student name="Spongebob" age={30} isStudent={true} />
      <Student name="Patrick" age={42} isStudent={false} />
      <Student />
      <Worker />
    </>
  );
}

export default App;
