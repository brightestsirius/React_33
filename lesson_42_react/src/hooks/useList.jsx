import { useState, useEffect } from "react";
import { service } from "../services/todos";

export default function useList() {
  const [list, setList] = useState([]);
  const [isPending, setIsPending] = useState(false);
  const [isError, setIsError] = useState();

  const getList = async () => {
    try {
      setIsPending(true);
      const response = await service.get();
      setList(response);
    } catch (error) {
      setIsError(String(error));
    } finally {
      setIsPending(false);
    }
  };

  const handleChangeCompleted = async (item) => {
    try {
      await service.put(item.id, { ...item, completed: !item.completed });
      getList();
    } catch (error) {
      console.log(error);
    }
  };

  const handleRemove = async (id) => {
    try {
      await service.delete(id);
      getList();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getList();
  }, []);

  return {
    list,
    isPending,
    isError,
    getList,
    handleChangeCompleted,
    handleRemove,
  };
}
