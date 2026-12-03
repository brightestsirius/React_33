import { useState } from "react";

export default function Color({ liftingColor }) {
  const [color, setColor] = useState(`#e91e63`);

  const handleChange = (event) => {
    const newColor = event.target.value;
    setColor(newColor);
    liftingColor(color);
  };

  return (
    <label style={{ color }}>
      Choose color:{" "}
      <input type="color" defaultValue={color} onChange={handleChange} />
    </label>
  );
}
