import {useEffect,useState} from "react";
import axios from "axios";

export default function Chest(){
  const [notes,setNotes]=useState([]);
  const [text,setText]=useState("");
  const [open,setOpen]=useState(null);

  const load=async()=>{
    const r=await axios.get("http://localhost:4000/api/notes");
    setNotes(r.data);
  };

  useEffect(()=>{ load(); },[]);

  const save=async()=>{
    await axios.post("http://localhost:4000/api/notes",{text});
    setText("");
    load();
  };

  return (
    <div className="card p-3 shadow bg-warning-subtle">
      <h3>🧰 Baúl de Papelitos</h3>

      <input className="form-control mb-2"
        value={text}
        onChange={e=>setText(e.target.value)}
      />
      <button className="btn btn-warning" onClick={save}>
        Guardar papelito
      </button>

      <div className="d-flex flex-wrap mt-3">
        {notes.map(n=>(
          <div key={n._id}
            className="m-2 p-3 bg-warning rounded shadow"
            style={{cursor:"pointer",width:120}}
            onClick={()=>setOpen(n.text)}
          >
            📜
          </div>
        ))}
      </div>

      {open && (
        <div className="alert alert-light mt-3">
          {open}
        </div>
      )}
    </div>
  );
}
