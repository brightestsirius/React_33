import { useState } from "react";
import { service } from "../../services/todos";

export default function Form({ getList }) {
  const [item, setItem] = useState({
    title: `Default title`,
    completed: true,
  });

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      await service.post(item);
      getList();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Title{" "}
        <input
          type="text"
          defaultValue={item.title}
          onChange={(event) =>
            setItem((prevState) => ({
              ...prevState,
              title: event.target.value,
            }))
          }
        />
      </label>
      <label>
        Completed{" "}
        <input
          type="checkbox"
          defaultChecked={item.completed}
          onChange={(event) =>
            setItem((prevState) => ({
              ...prevState,
              completed: event.target.checked,
            }))
          }
        />
      </label>
      <button>Create</button>
    </form>
  );
}
