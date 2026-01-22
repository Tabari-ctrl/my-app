import { useState, useEffect } from "react";
import "./styles.css";
import { NewTodoForm } from "./NewTodoForm"; //Always remeber to import Component if not that error will make u lose ur shit
import { TodoList } from "./TodoList";
export default function HandelInput() {
  const [todos, setTodos] = useState(() => {
    // this run within the main state, it only runs once
    const localValue = localStorage.getItem("ITEMS"); // this retrive the code from the local storage
    if (localValue === null) return [];

    return JSON.parse(localValue); //thsi cooverts all the array to a String
  });
  // u set state using useState in the component hooks React
  useEffect(() => {
    localStorage.setItem("ITEMS", JSON.stringify(todos)); // tells React to save everthing on a local storge
  }, [todos]);
  function toggleTodo(id, completed) {
    setTodos((currentTodos) => {
      return currentTodos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, completed };
        }
        return todo;
      });
    });
  }
  function addTodos(title) {
    //the title get an arrgumrnt that was passed using onSubmit(newIteam)
    setTodos((currentTodos) => {
      return [...currentTodos, { id: Date.now(), title, completed: false }];
    });
  }
  function todosDelete(id) {
    // method for deleting todos
    setTodos((currentTodos) => {
      return currentTodos.filter((todos) => todos.id !== id);
    });
  }
  return (
    <>
      <NewTodoForm onSubmit={addTodos} />
      <h1>Todo List</h1>
      <TodoList
        todos={todos}
        todosDelete={todosDelete}
        toggleTodo={toggleTodo}
      />
    </>
  );
}
