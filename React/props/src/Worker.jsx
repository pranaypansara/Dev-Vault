function Worker({ name = "defaultname", age = "defaultage" }) {
  return (
    <div className="worker">
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}
export default Worker;
