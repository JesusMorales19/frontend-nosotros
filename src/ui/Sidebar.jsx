import { Link } from "react-router-dom";
import { useState } from "react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Botón hamburguesa */}
      <button
        className="hamburger-btn"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      <div className={`sidebar ${open ? "open" : ""}`}>
        <h4 className="text-center mb-4">💖 Nosotros</h4>

        <Link to="/dashboard" className="btn btn-outline-light w-100 mb-2" onClick={() => setOpen(false)}>
          🏠 Dashboard
        </Link>
        <Link to="/dashboard/fotos" className="btn btn-outline-light w-100 mb-2" onClick={() => setOpen(false)}>
          📸 Fotos
        </Link>
        <Link to="/dashboard/videos" className="btn btn-outline-light w-100 mb-2" onClick={() => setOpen(false)}>
          🎥 Videos
        </Link>
        <Link to="/dashboard/notas" className="btn btn-outline-light w-100 mb-2" onClick={() => setOpen(false)}>
          📝 Notas
        </Link>
        <Link to="/dashboard/cartas" className="btn btn-outline-light w-100 mb-2" onClick={() => setOpen(false)}>
          💌 Cartas
        </Link>
      </div>

      <style>{`
        .hamburger-btn {
          position: fixed;
          top: 10px;
          left: 10px;
          z-index: 1100;
          font-size: 2rem;
          background: #ff4081;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 5px 12px;
          cursor: pointer;
        }

        .sidebar {
          position: fixed;
          top: 0;
          left: 0;
          width: 250px;
          height: 100vh;
          background: #343a40;
          color: white;
          padding: 20px;
          transform: translateX(-100%);
          transition: transform 0.3s ease-in-out;
          z-index: 1050;
          overflow-y: auto;
        }

        .sidebar::-webkit-scrollbar {
          width: 6px;
        }
        .sidebar::-webkit-scrollbar-thumb {
          background-color: rgba(255,255,255,0.3);
          border-radius: 3px;
        }

        .sidebar.open {
          transform: translateX(0);
        }

        @media(min-width: 992px) {
          .sidebar {
            position: sticky;
            top: 0;
            transform: translateX(0);
            height: 100vh;
            overflow-y: auto;
          }
          .hamburger-btn { display: none; }
        }
      `}</style>
    </>
  );
}
