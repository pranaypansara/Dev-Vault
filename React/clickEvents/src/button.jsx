function Button() {
  const handleClick = () => console.log("OUCH!");

  let count = 0;
  const handleClick2 = (name) => {
    if (count < 3) {
      count++;
      console.log(`${name}, you clicked me ${count} time/s`);
    } else {
      console.log(`${name} stop clicking me`);
    }
  };

  return (
    <>
      <button onClick={handleClick}>Click me</button>

      <button onClick={() => handleClick2("Pranay")}>Click me too</button>
    </>
  );
}

export default Button;
