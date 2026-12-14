import { useState, useEffect } from "react";

export default function Dashboard() {
  const [list, setList] = useState([]);
  const [isPending, setIsPending] = useState(false);
  const [isError, setIsError] = useState();

  const fetchList = async () => {
    try {
      setIsPending(true);
      const request = await fetch(
        `https://6af1f8e942c6561ced38dcd0.mockapi.io/todos`,
      );
      if (!request.ok) throw new Error(request.statusText);

      const response = await request.json();
      setList(response);
    } catch (error) {
      console.log(error);
      setIsError(String(error));
    } finally {
      setIsPending(false);
    }
  };

  const fetchChange = async (id, payload) => {
    try {
      setIsPending(true);
      const request = await fetch(
        `https://6af1f8e942c6561ced38dcd0.mockapi.io/todos/${id}`,
        {
          method: `PUT`,
          body: JSON.stringify(payload),
          headers: {
            "Content-type": "application/json",
          },
        },
      );
      if (!request.ok) throw new Error(request.statusText);

      const response = await request.json();
      setList(response);
    } catch (error) {
      console.log(error);
      setIsError(String(error));
    } finally {
      setIsPending(false);
    }
  };

  const fetchRemove = async (id) => {
    try {
      setIsPending(true);
      const request = await fetch(
        `https://6af1f8e942c6561ced38dcd0.mockapi.io/todos/${id}`,
        {
          method: `DELETE`,
        },
      );
      if (!request.ok) throw new Error(request.statusText);

      const response = await request.json();
      setList(response);
    } catch (error) {
      console.log(error);
      setIsError(String(error));
    } finally {
      setIsPending(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const handleChangeCompleted = async (item) => {
    try {
      await fetchChange(item.id, { ...item, completed: !item.completed });
      fetchList();
    } catch (error) {
      console.log(error);
    }
  };

  const handleRemove = async (id) => {
    try {
      await fetchRemove(id);
      fetchList();
    } catch (error) {
      console.log(error);
    }
  };

  if (isPending) return <p>Pending...</p>;
  if (isError) return <p>{isError}</p>;

  return (
    <>
      {list.length ? (
        <ul>
          {list.map((item) => (
            <li key={item.id}>
              {item.title}{" "}
              <input
                type="checkbox"
                defaultChecked={item.completed}
                onChange={() => handleChangeCompleted(item)}
              />
              <button onClick={() => handleRemove(item.id)}>Delete</button>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
