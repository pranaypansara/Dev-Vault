function Button() {
  const handleClick = () => console.log("OUCH!");

  const handleClick2 = (name) => console.log(`${name} stop clicking me`);

  return (
    <>
      <button onClick={handleClick}>Click me</button>

      <button onClick={() => handleClick2("Pranay")}>Click me too</button>
    </>
  );
}

export default Button;
