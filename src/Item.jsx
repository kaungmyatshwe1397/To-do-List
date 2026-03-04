

export default function Item({ data, del, toggle }) {
  return (
    <div>
      <li>
        <button onClick={()=>toggle(data.id)}>{data.done ? "done" : "undone"}</button>
        {data.list}
        <button onClick ={()=>{del(data.id)}} >Delete </button>
      </li>
    </div>
  );
}
