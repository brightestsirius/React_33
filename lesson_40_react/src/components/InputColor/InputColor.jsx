import { useState } from "react";

export default function InputColor({liftingColor}) {
  const [color, setColor] = useState(`#fe345f`);

  const handleChangeColor = (event) => {
    setColor(event.target.value); // red
    liftingColor(event.target.value); // red
  }

  return (
    <input type="color" defaultValue={color} onChange={handleChangeColor} />
  );
}
