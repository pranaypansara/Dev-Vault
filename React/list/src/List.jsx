function List(props) {

  const fruits = props.items;

  //sorting the list
  fruits.sort((a, b) => a.name.localeCompare(b.name));
  //numeric - fruits.sort((a, b) => a.calories-b.calories);

  //filtering the list
  const lowCalFruits = fruits.filter((fruit) => fruit.calories < 100);

  const listItems = fruits.map((fruit) => (
    <li key={fruit.id}>
      {fruit.name}: &nbsp;{fruit.calories}
    </li>
  ));

  const LowCalItems = lowCalFruits.map((fruit) => (
    <li key={fruit.id}>
      {fruit.name}: &nbsp;{fruit.calories}
    </li>
  ));

  return(
    <div>
      <h3>All Fruits</h3>
      <ol>{listItems}</ol>

      <h3>Low Cal Fruits</h3>
      <ol>{LowCalItems}</ol>
    </div>
  );
}
export default List;
