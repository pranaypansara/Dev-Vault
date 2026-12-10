function List() {
  const fruits = [
    { id: 1, name: "apple", calories: 95 },
    { id: 2, name: "orange", calories: 45 },
    { id: 3, name: "banana", calories: 105 },
    { id: 4, name: "coconut", calories: 159 },
    { id: 5, name: "pineapple", calories: 37 },
  ];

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
