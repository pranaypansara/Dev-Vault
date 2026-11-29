//styling: external: index.css
//         modules: Button.module.css
//         inline

import styles from "./Button.module.css";

function Button() {
  const inlineStyles = {
    backgroundColor: "hsl(0, 100%, 50%)",
    color: "white",
    padding: "10px 20px",
    margin: "5px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
  };

  return (
    <>
      <button className="button1">Click me 1</button>
      <button className={styles.button2}>Click me 2</button>
      <button style={inlineStyles}>Click me 3</button>
    </>
  );
}

export default Button;
