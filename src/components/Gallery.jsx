import { useEffect,useState } from "react";
import axios from "axios";

export default function Gallery(){
  const [items,setItems]=useState([]);

  const load=async()=>{
    const r=await axios.get("http://localhost:4000/api/media");
    setItems(r.data);
  };

  useEffect(()=>{ load(); },[]);

  const upload = e=>{
    const file=e.target.files[0];
    const reader=new FileReader();

    reader.onload=async ()=>{
      await axios.post("http://localhost:4000/api/media",{
        name:file.name,
        type:file.type.startsWith("video")?"video":"image",
        data:reader.result
      });
      load();
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="card p-3 shadow mb-4">
      <h3>📸 Recuerdos</h3>
      <input type="file" onChange={upload} className="form-control mb-3"/>

      <div className="row">
        {items.map(i=>(
          <div key={i._id} className="col-md-3 mb-3">
            {i.type==="image"
              ? <img src={i.data} className="img-fluid rounded"/>
              : <video src={i.data} controls className="w-100"/>}
          </div>
        ))}
      </div>
    </div>
  );
}
