import Item from "./Item";
import { useRef, useState } from "react";
import "./App.css";

export default function App() {
  const formRef = useRef();

  const [data, setData] = useState([]);

  const add = () => {
    const ids = data.map((ids) => ids.id);
    let id = Math.max(...ids) + 1;
    if (data.length == 0) {
      id = 1;
    }
    if (!formRef.current.value) {
      return false;
    }
    const list = formRef.current.value;
    setData([...data, { id, list, done: false }]);
  };
  const del = (id) => {
    const newData = data.filter((data) => data.id !== id);
    setData(newData);
  };
  console.log(data);
  const toggle = (id) => {
    setData(
      data.map((data) => {
        if (data.id == id) data.done = !data.done;
        return data;
      }),
    );
  };
  return (
    <div className="app-container">
      <div className="header-section">
        <h1 className="header-title">To-do-List</h1>
        <div className="note-count-wrapper">
          <span className="note-count-label">List count</span>
          <span className="note-count-badge">{data.filter(data=>data.done === false).length}</span>
        </div>
        <form
          className="form-container"
          onSubmit={(e) => {
            e.preventDefault();
            add();
            e.currentTarget.reset();
          }}
        >
          <input
            type="text"
            className="note-input"
            ref={formRef}
            placeholder="Enter to-do-list"
          />
          <button type="submit" className="add-note-button">
            Add List
          </button>
        </form>
      </div>

      <div className="list-section">
        <h2 className="list-title">Unchecked list</h2>
        <ul className="items-list">
          {data
            .filter((data) => data.done == false)
            .map((data) => {
              return (
                <Item key={data.id} data={data} del={del} toggle={toggle} />
              );
            })}
        </ul>
      </div>
      <div className="list-section">
        <h2 className="list-title">Checked list</h2>
        <ul className="items-list">
          {data
            .filter((data) => data.done == true)
            .map((data) => {
              return (
                <Item key={data.id} data={data} del={del} toggle={toggle} />
              );
            })}
        </ul>
      </div>
    </div>
  );
}
