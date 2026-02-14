import { useEffect, useState, useRef } from "react";
import { api } from "../api.js";

export default function Cartas() {
  const [data, setData] = useState([]);
  const [text, setText] = useState("");
  const [selected, setSelected] = useState(null);
  const [openEnvelopeModal, setOpenEnvelopeModal] = useState(false);
  const [openLetterModal, setOpenLetterModal] = useState(false);
  const [dragX, setDragX] = useState(0);
  const dragRef = useRef();

  const [page, setPage] = useState(0);
  const [pages, setPages] = useState([]);

  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/letters", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const filtered = res.data.filter(
          (c) => username === "jesus" ? c.from === "fernanda" : c.from === "jesus"
        );
        setData(filtered);
      } catch (err) {
        console.error(err);
        alert("Error cargando cartas.");
      }
    };
    load();
  }, [token, username]);

  const create = async () => {
    if (!text.trim()) return alert("Escribe algo antes de crear la carta.");
    try {
      await api.post(
        "/letters",
        { text, from: username, to: username === "jesus" ? "fernanda" : "jesus" },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setText("");
      const res = await api.get("/letters", { headers: { Authorization: `Bearer ${token}` } });
      const filtered = res.data.filter(
        (c) => username === "jesus" ? c.from === "fernanda" : c.from === "jesus"
      );
      setData(filtered);
    } catch (err) {
      console.error(err);
      alert("No se pudo crear la carta.");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("¿Quieres eliminar esta carta?")) return;
    try {
      await api.delete(`/letters/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setOpenLetterModal(false);
      setSelected(null);
      setPages([]);
      setPage(0);
      const res = await api.get("/letters", { headers: { Authorization: `Bearer ${token}` } });
      const filtered = res.data.filter(
        (c) => username === "jesus" ? c.from === "fernanda" : c.from === "jesus"
      );
      setData(filtered);
    } catch (err) {
      console.error(err);
      alert("No se pudo eliminar la carta.");
    }
  };

  const openEnvelope = (carta) => {
    setSelected(carta);
    setOpenEnvelopeModal(true);
    setDragX(0);
  };

  const handleDrag = (e) => {
    const x = e.clientX || (e.touches && e.touches[0].clientX);
    if (!dragRef.current) return;
    const rect = dragRef.current.getBoundingClientRect();
    const offset = x - rect.left;
    setDragX(offset > 0 ? offset : 0);
  };

  const handleDragEnd = () => {
    if (dragX > 120) { 
      setOpenEnvelopeModal(false);
      setOpenLetterModal(true);
      paginateText();
    } else {
      setDragX(0);
    }
  };

  // Dividir texto en páginas según altura aproximada
  const paginateText = () => {
    if (!selected) return;
    const words = selected.text.split(/\s+/);
    const linesPerPage = 15; // ajusta según el tamaño de modal
    const pagesArray = [];
    let currentPage = "";
    let lineCount = 0;

    words.forEach(word => {
      const newLineCount = lineCount + (word.includes("\n") ? word.split("\n").length : 1);
      if (newLineCount > linesPerPage) {
        pagesArray.push(currentPage.trim());
        currentPage = word + " ";
        lineCount = word.includes("\n") ? word.split("\n").length : 1;
      } else {
        currentPage += word + " ";
        lineCount = newLineCount;
      }
    });

    if (currentPage) pagesArray.push(currentPage.trim());
    setPages(pagesArray);
    setPage(0);
  };

  return (
    <>
      <h3>Cartas</h3>

      <textarea
        className="form-control mb-2"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Escribe tu carta aquí..."
      />
      <button className="btn btn-danger mb-4" onClick={create}>
        Crear carta
      </button>

      <div className="d-flex flex-wrap gap-3">
        {data.map((c) => (
          <div
            key={c._id}
            className="envelope-icon"
            onClick={() => openEnvelope(c)}
          >
            💌
          </div>
        ))}
      </div>

      {/* Modal sobre */}
      {openEnvelopeModal && (
        <div className="modal-overlay">
          <div className="envelope-modal">
            <h3>💌 Desliza el sobre para abrir</h3>
            <div
              className="envelope-drag"
              ref={dragRef}
              onMouseMove={handleDrag}
              onMouseUp={handleDragEnd}
              onMouseLeave={handleDragEnd}
              onTouchMove={handleDrag}
              onTouchEnd={handleDragEnd}
              style={{ transform: `translateX(${dragX}px)` }}
            >
              ✉️
            </div>
          </div>
        </div>
      )}

      {/* Modal carta abierta */}
      {openLetterModal && selected && (
        <div className="modal-overlay">
          <div className="letter-modal large-modal">
            <h3>Carta de {selected.from}</h3>
            <div className="letter-content">
              {pages[page]}
            </div>
            <div className="modal-buttons">
              <button className="btn btn-outline-secondary"
                onClick={() => setPage(p => Math.max(p - 1, 0))}
                disabled={page === 0}
              >
                Anterior
              </button>
              <span>Página {page + 1} de {pages.length}</span>
              <button className="btn btn-outline-secondary"
                onClick={() => setPage(p => Math.min(p + 1, pages.length - 1))}
                disabled={page >= pages.length - 1}
              >
                Siguiente
              </button>
            </div>
            <div className="modal-buttons mt-2">
              <button className="btn btn-outline-danger" onClick={() => remove(selected._id)}>
                Eliminar
              </button>
              <button className="btn btn-outline-secondary" onClick={() => setOpenLetterModal(false)}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .envelope-icon {
          font-size: 60px;
          cursor: pointer;
          width: 100px;
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 6px 15px rgba(0,0,0,0.3);
          transition: transform 0.3s;
        }
        .envelope-icon:hover { transform: scale(1.3) rotate(-5deg); }

        .modal-overlay {
          position: fixed;
          top:0; left:0;
          width:100vw; height:100vh;
          background: rgba(0,0,0,0.6);
          display: flex; justify-content: center; align-items: center;
          z-index: 100;
        }

        .envelope-modal {
          background: #fffef0;
          padding: 30px;
          border-radius: 16px;
          text-align: center;
        }

        .envelope-drag {
          font-size: 100px;
          cursor: grab;
          margin-top: 20px;
          user-select: none;
          transition: transform 0.2s;
        }

        .letter-modal.large-modal {
          background: #fffaf0;
          padding: 30px;
          border-radius: 16px;
          width: 90%;
          max-width: 1000px;
          height: 80vh; /* casi pantalla completa */
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
        }

        .letter-content {
          background: #fffbea;
          padding: 20px;
          width: 100%;
          border-radius: 12px;
          font-family: 'Indie Flower', cursive;
          font-size: 20px;
          white-space: pre-wrap;
          overflow: hidden; /* no scroll */
          flex-grow: 1;
        }

        .modal-buttons {
          display: flex;
          justify-content: space-between;
          width: 100%;
          margin-top: 10px;
          align-items: center;
        }

        .modal-buttons.mt-2 { margin-top: 10px; }
      `}</style>
    </>
  );
}
