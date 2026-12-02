function UserGreeting(props) {
  const greetTrue = <h2 className="greetTrue">Welcome {props.username}</h2>;

  const greetFalse = <h2 className="greetFalse">Please log in to continue</h2>;

  return props.isLoggedIn ? greetTrue : greetFalse;
}
export default UserGreeting;
