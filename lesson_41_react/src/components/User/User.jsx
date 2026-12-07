import { useState, useEffect } from "react";

export default function User() {
  const [user, setUser] = useState({
    name: `Taras`,
    age: 23,
    email: `taras@gmail.com`,
  });

  useEffect(() => {
    console.log(`🟢 Start work with user`);

    return () => {
      console.log(`🔴 Close connection with user`);
    };
  }, []);

  const handleChangeItem = (key, value) => {
    const newValue = prompt(`Enter new ${key}`, value);
    setUser((prevState) => ({ ...prevState, [`${key}`]: newValue }));
  };

  useEffect(() => {
    console.log(`🟡 Start connection with ${user.email}`);

    return () => {
      console.log(`🔴 Stop connection with`, user.email);
    };
  }, [user.email]);

  return (
    <ul>
      {Object.entries(user).map(([key, value]) => (
        <li key={key}>
          {key}: {value}{" "}
          <button onClick={() => handleChangeItem(key, value)}>Change</button>
        </li>
      ))}
    </ul>
  );
}
