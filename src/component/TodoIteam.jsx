export function TodoIteam({ id, title, completed, todosDelete, toggleTodo }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={completed}
          onChange={(e) => toggleTodo(id, e.target.checked)}
        />
        {title}
      </label>
      <button onClick={() => todosDelete(id)} className="btn btn-danger">
        Delete
      </button>
    </li>
  );
}
