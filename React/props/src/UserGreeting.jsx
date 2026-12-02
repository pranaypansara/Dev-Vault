function UserGreeting({ isLoggedIn = false, username = "default" }) {
  const greetTrue = <h2 className="greetTrue">Welcome {username}</h2>;

  const greetFalse = <h2 className="greetFalse">Please log in to continue</h2>;

  return isLoggedIn ? greetTrue : greetFalse;
}
export default UserGreeting;
