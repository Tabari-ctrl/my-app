import { TodoIteam } from "./TodoIteam";
export function TodoList({ todos, toggleTodo, todosDelete }) {
  return (
    <ul className="list">
      {todos.length === 0 && "No Todos"}
      {todos.map((todo) => {
        return (
          <TodoIteam
            {...todo}// this replace the use of id={todos.id} but the names have to be the same
            key={todo.id}
            toggleTodo={toggleTodo}
            todosDelete={todosDelete}
          />
        );
      })}
    </ul>
  );
}
