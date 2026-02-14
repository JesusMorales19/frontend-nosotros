import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function Fotos() {
  const [data, setData] = useState([]);
  const [file, setFile] = useState();

  // Cargar todas las fotos desde el backend
  const load = async () => {
    try {
      const r = await api.get("/photos");
      setData(r.data);
    } catch (err) {
      console.error("Error cargando fotos:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Subir nueva foto
  const upload = async () => {
    if (!file) return;

    const fd = new FormData();
    fd.append("photo", file); // debe coincidir con upload.single("photo") en backend

    try {
      await api.post("/photos/upload", fd);
      setFile(null); // limpiar input
      load(); // recargar fotos
    } catch (err) {
      console.error("Error subiendo foto:", err);
      alert("Error al subir la foto");
    }
  };

  return (
    <>
      <h3>📸 Fotos</h3>

      <div className="mb-3 d-flex align-items-center">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="form-control"
        />
        <button
          className="btn btn-danger ms-2"
          onClick={upload}
          disabled={!file}
        >
          Subir
        </button>
      </div>

      <div className="row mt-3">
        {data.map((x) => (
          <div
            className="col-6 col-md-3 mb-3 d-flex justify-content-center"
            key={x._id}
          >
            <div
              style={{
                width: "200px",
                height: "200px",
                overflow: "hidden",
                borderRadius: "10px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
              }}
            >
              <img
                src={`data:${x.mimetype};base64,${x.data}`}
                alt={x.filename}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover", // ajusta la imagen al contenedor
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
