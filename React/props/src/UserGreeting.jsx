function UserGreeting(props) {
  return props.isLoggedIn ? (
    <h2 className="greetTrue">Welcome {props.username}</h2>
  ) : (
    <h2 className="greetFalse">Please log in to continue</h2>
  );
}
export default UserGreeting;
