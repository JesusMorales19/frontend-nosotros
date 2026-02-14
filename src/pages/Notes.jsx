import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function Notas() {
  const [data, setData] = useState([]);
  const [text, setText] = useState("");
  const [modalNote, setModalNote] = useState(null);
  const token = localStorage.getItem("token");

  // Cargar notas
  const load = async () => {
    try {
      const res = await api.get("/notes", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setData(res.data);
    } catch (err) {
      console.error("Error cargando notas:", err);
      alert("No se pudieron cargar las notas. Revisa tu login.");
    }
  };

  useEffect(() => { load(); }, []);

  // Crear nota
  const create = async () => {
    if (!text.trim()) return alert("Escribe algo antes de crear la nota.");
    try {
      await api.post("/notes", { text }, { headers: { Authorization: `Bearer ${token}` } });
      setText("");
      load();
    } catch (err) {
      console.error("Error creando nota:", err);
      alert("No se pudo crear la nota. Revisa tu login.");
    }
  };

  // Eliminar nota
  const remove = async (id) => {
    if (!window.confirm("¿Quieres eliminar esta nota?")) return;
    try {
      await api.delete(`/notes/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setModalNote(null);
      load();
    } catch (err) {
      console.error("Error eliminando nota:", err);
      alert("No se pudo eliminar la nota.");
    }
  };

  return (
    <>
      <h3>Notas 💌</h3>

      <textarea
        className="form-control mb-3"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Escribe tu nota aquí..."
      />

      <button className="btn btn-danger mb-4" onClick={create}>
        Crear nota
      </button>

      <div className="notes-container">
        {data.map((n) => (
          <div
            key={n._id}
            className="heart-icon"
            onClick={() => setModalNote(n)}
          >
            ❤️
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalNote && (
        <div className="modal-overlay" onClick={() => setModalNote(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h4>💖 Nota</h4>
            <p>{modalNote.text}</p>
            <div className="modal-buttons">
              <button className="btn btn-danger" onClick={() => remove(modalNote._id)}>
                Eliminar
              </button>
              <button className="btn btn-secondary" onClick={() => setModalNote(null)}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .notes-container {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
        }
        .heart-icon {
          font-size: 40px;
          cursor: pointer;
          transition: transform 0.3s, text-shadow 0.3s;
        }
        .heart-icon:hover {
          transform: scale(1.3);
          text-shadow: 0 0 10px rgba(255,0,100,0.7);
        }

        /* Modal overlay */
        .modal-overlay {
          position: fixed;
          top:0; left:0;
          width:100%; height:100%;
          background: rgba(0,0,0,0.6);
          display:flex;
          justify-content:center;
          align-items:center;
          z-index: 1000;
        }
        .modal-content {
          background: #ffe6f0;
          padding: 30px;
          border-radius: 25px;
          max-width: 400px;
          width: 90%;
          text-align: center;
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
          animation: popin 0.3s ease-out;
        }
        .modal-content h4 {
          margin-bottom: 15px;
          color: #d1006c;
        }
        .modal-content p {
          font-size: 1rem;
          line-height: 1.4;
          margin-bottom: 20px;
        }
        .modal-buttons {
          display: flex;
          justify-content: space-around;
        }
        @keyframes popin {
          0% { transform: scale(0.5); opacity:0; }
          100% { transform: scale(1); opacity:1; }
        }
      `}</style>
    </>
  );
}
