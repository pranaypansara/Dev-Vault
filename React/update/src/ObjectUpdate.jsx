//spread operator: used to spread an object and change a value of its element

import { useState } from "react";

function ObjectUpdate() {
  const [car, setCar] = useState({
    year: 2024,
    make: "Ford",
    model: "Mustang",
  });

  function handleYearChange(event) {
    setCar((car) => ({ ...car, year: event.target.value }));
  }
  function handleMakeChange(event) {}
  function handleModelChange(event) {}

  return (
    <div>
      <p>
        Your favourite car is: {car.year} {car.make}, {car.company}
      </p>

      <input type="number" value={car.year} onChange={handleYearChange} />
      <br />
      <input type="string" value={car.make} onChange={handleMakeChange} />
      <br />
      <input type="string" value={car.model} onChange={handleModelChange} />
    </div>
  );
}

export default ObjectUpdate;
