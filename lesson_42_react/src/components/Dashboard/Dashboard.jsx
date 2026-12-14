import React from "react";
import List from "./List";
import Form from "./Form";
import Filter from "./Filter";

import useList from "../../hooks/useList";
import useFilteredList from "../../hooks/useFilteredList";
import useSortedList from "../../hooks/useSortedList";

import "./style.sass";
import styles from "./Dasboard.module.sass";

export default function Dashboard() {
  const {
    list,
    isPending,
    isError,
    getList,
    handleChangeCompleted,
    handleRemove,
  } = useList();
  const { sortedList } = useSortedList(list);
  const { filter, filteredList, changeFilter } = useFilteredList(sortedList);

  if (isPending) return <p>Pending...</p>;
  if (isError) return <p>{isError}</p>;

  return (
    <div className={styles.dashboard}>
      <Form getList={getList} />
      <Filter filter={filter} changeFilter={changeFilter} />
      <List
        list={filteredList}
        handleChangeCompleted={handleChangeCompleted}
        handleRemove={handleRemove}
      />
    </div>
  );
}
