//spread operator: used to spread an object and change a value of its element ex: ...c

import { useState } from "react";

function ObjectUpdate() {
  const [car, setCar] = useState({
    year: 2024,
    make: "Ford",
    model: "Mustang",
  });

  function handleYearChange(event) {
    setCar((c) => ({ ...c, year: event.target.value }));
  }
  function handleMakeChange(event) {
    setCar((c) => ({ ...c, make: event.target.value }));
  }
  function handleModelChange(event) {
    setCar((c) => ({ ...c, model: event.target.value }));
  }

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
