import { useState } from "react";

function ObjectUpdate() {
  const [car, setCar] = useState({
    year: 2024,
    make: "Ford",
    model: "Mustang",
  });

  return (
    <div>
      <p>
        Your favourite car is: {car.year} {car.make}, {car.company}
      </p>

      <input type="number" value={car.year}/><br />
      <input type="string" value={car.make}/><br />
      <input type="string" value={car.model}/>
    </div>
  );
}

export default ObjectUpdate;