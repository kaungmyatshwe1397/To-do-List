import Item from "./Item";
import { useRef, useState } from "react";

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
    <div>
      <div>
        <h1>The note</h1>
        <h2>Note count {`(${data.length})`}</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            add();
            e.currentTarget.reset();
          }}
        >
          <input type="text" ref={formRef} />
          <button type="submit">Enter note</button>
        </form>
      </div>

      <div>
        <h2>Unchecked list</h2>
        <ul>
          {data
            .filter((data) => data.done == false)
            .map((data) => {
              return (
                <Item key={data.id} data={data} del={del} toggle={toggle} />
              );
            })}
        </ul>
      </div>
      <hr />
      <div>
        <h2>checked list</h2>
        <ul>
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
