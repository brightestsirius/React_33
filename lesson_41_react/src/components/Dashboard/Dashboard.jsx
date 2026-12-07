import { useState, useEffect } from "react";

export default function Dashboard() {
  const [list, setList] = useState([]);
  const [sortedList, setSortedList] = useState([]);

  const [isPending, setIsPending] = useState(false);
  const [isError, setIsError] = useState();

  const [showDashboard, setShowDashboard] = useState(true);

  let [color, setColor] = useState(`#000`);

  const fetchTodos = async () => {
    try {
      setIsPending(true);
      const request = await fetch(
        `https://6af1f8e942c6561ced38dcd0.mockapi.io/todos`,
      );
      if (!request.ok) throw new Error(request.statusText);

      const response = await request.json();
      setList(response);
    } catch (error) {
      setIsError(String(error));
    } finally {
      setIsPending(false);
    }
  };

  const fetchPutTodos = async (id, payload) => {
    try {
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
      return response;
    } catch (error) {
      setIsError(String(error));
    }
  };

  const fetchDeleteTodo = async id => {
    try{
      const request = await fetch(`https://6af1f8e942c6561ced38dcd0.mockapi.io/todos/${id}`);
      if(!request.ok) throw new Error(request.statusText);

      const response = await request.json();
      return response;
    } catch(error){
      console.log(error);
    }
  }

  useEffect(() => {
    console.log(`🟢 Dashboard mounted`);
    fetchTodos();
  }, []);

  useEffect(()=>{
    console.log(`🟢 Open WebSocket`);

    return () => {
        console.log(`🔴 Dashboard unmounted`);
        console.log(`🔴 Close WebSocket`);
    }
  }, [])

  useEffect(() => {
    console.log(`🟡 list modified`, list);
    setSortedList([...list].sort((a, b) => a.completed - b.completed));
  }, [list]);

  useEffect(() => {
    console.log(`🟡 color modified`, color);
  }, [color]);

  const handleItemCompleted = async (item) => {
    try {
      await fetchPutTodos(item.id, { ...item, completed: !item.completed });
      fetchTodos();
    } catch (error) {
      console.log(error);
    }
  };

  const handleItemRemove = async (id) => {
    try{
      await fetchDeleteTodo(id);
      fetchTodos();
    } catch(error){
      console.log(error);
    }
  }

  return showDashboard ? (
    <div style={{border: `2px dashed black`, padding: `10px`}}>
      <button onClick={() => setShowDashboard(false)}>Close Dashboard</button>
      <hr></hr>
      <label>
        Color:{" "}
        <input
          type="color"
          defaultValue={color}
          onChange={(event) => setColor(event.target.value)}
        />
      </label>
      <hr></hr>
      {isPending && <p>List is loading....</p>}
      {isError && <p>Error: {isError}</p>}
      {sortedList.length ? (
        <ul>
          {sortedList.map((item) => (
            <li key={item.id} style={{ color: item.completed && color }}>
              {item.title}{" "}
              <input
                type="checkbox"
                defaultChecked={item.completed}
                onChange={() => handleItemCompleted(item)}
              />
              <button onClick={() => handleItemRemove(item.id)}>Delete</button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  ) : null;
}
