import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function Videos() {
  const [data, setData] = useState([]);
  const [file, setFile] = useState();

  // Cargar todos los videos
  const load = async () => {
    try {
      const r = await api.get("/videos"); // tu backend debe tener /api/videos
      setData(Array.isArray(r.data) ? r.data : []);
    } catch (err) {
      console.error("Error cargando videos:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Subir nuevo video
  const upload = async () => {
    if (!file) return alert("Selecciona un video primero");

    const fd = new FormData();
    fd.append("file", file); // debe coincidir con upload.single("file") en backend

    try {
      await api.post("/videos", fd);
      setFile(null);
      load();
    } catch (err) {
      console.error("Error subiendo video:", err);
      alert("Error al subir el video");
    }
  };

  return (
    <>
      <h3>🎥 Videos</h3>

      <div className="mb-3 d-flex align-items-center">
        <input
          type="file"
          accept="video/*"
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
            className="col-12 col-md-6 mb-3 d-flex justify-content-center"
            key={x._id}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "400px",
                overflow: "hidden",
                borderRadius: "10px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
              }}
            >
              <video
                controls
                src={x.path} // x.path debe ser el base64 del video
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "cover",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
