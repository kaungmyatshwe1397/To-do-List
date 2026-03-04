export default function Item({ data, del, toggle }) {
  return (
    <li className="item-container">
      <button
        className={`toggle-button ${data.done ? "done" : ""}`}
        onClick={() => toggle(data.id)}
        title={data.done ? "Mark as undone" : "Mark as done"}
      >
        {data.done ? "done" : "undone"}
      </button>
      <span className="item-text" >{data.list}</span>
      <button
        className="delete-button"
        onClick={() => del(data.id)}
        title="Delete item"
      >
        Delete
      </button>
    </li>
  );
}
