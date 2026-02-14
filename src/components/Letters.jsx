import {useEffect,useState} from "react";
import axios from "axios";

export default function Letters(){
  const [list,setList]=useState([]);
  const [text,setText]=useState("");

  const load=async()=>{
    const r=await axios.get("http://localhost:4000/api/letters");
    setList(r.data);
  };

  useEffect(()=>{ load(); },[]);

  const save=async()=>{
    await axios.post("http://localhost:4000/api/letters",{text});
    setText("");
    load();
  };

  return (
    <div className="card p-3 shadow mb-4 bg-light">
      <h3>💌 Cartas de Amor</h3>
      <textarea className="form-control mb-2"
        value={text}
        onChange={e=>setText(e.target.value)}
      />
      <button className="btn btn-danger" onClick={save}>Guardar</button>

      {list.map(l=>(
        <div key={l._id} className="mt-3 p-3 border rounded bg-white">
          {l.text}
        </div>
      ))}
    </div>
  );
}
