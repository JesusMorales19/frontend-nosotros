import Sidebar from "../ui/Sidebar";
import { Routes, Route } from "react-router-dom";
import Fotos from "./Photos";
import Videos from "./Videos";
import Notas from "./Notes";
import Cartas from "./Letters";
import { useState, useEffect } from "react";
import { api } from "../api.js";

function diasJuntos() {
  const inicio = new Date("2022-11-30");
  const hoy = new Date();
  return Math.floor((hoy - inicio) / (1000 * 60 * 60 * 24));
}

export default function Dashboard() {
  const [counts, setCounts] = useState({ photos: 0, videos: 0, notes: 0, letters: 0 });
  const [phrase, setPhrase] = useState("");

  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");

  const phrasesList = [
    "Cada día contigo es un nuevo capítulo de felicidad 💖",
    "El amor crece con pequeños detalles diarios.",
    "Juntos es mi lugar favorito.",
    "Eres mi razón de sonreír cada mañana.",
    "Amar es vivir juntos los pequeños momentos."
  ];

  useEffect(() => {
    const loadCounts = async () => {
      try {
        const [photosRes, videosRes, notesRes, lettersRes] = await Promise.all([
          api.get("/photos", { headers: { Authorization: `Bearer ${token}` } }),
          api.get("/videos", { headers: { Authorization: `Bearer ${token}` } }),
          api.get("/notes", { headers: { Authorization: `Bearer ${token}` } }),
          api.get("/letters", { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        // Filtrado personalizado
        const notesFiltered = notesRes.data.filter(n => n.author === username);
        const lettersFiltered = lettersRes.data.filter(c => {
          // Si soy jesus, me interesan las cartas que vienen de Fernanda
          if (username === "jesus") return c.from === "fernanda";
          // Si soy fernanda, me interesan las cartas que vienen de Jesus
          if (username === "fernanda") return c.from === "jesus";
          return false;
        });

        setCounts({
          photos: photosRes.data.length,
          videos: videosRes.data.length,
          notes: notesFiltered.length,
          letters: lettersFiltered.length,
        });
      } catch (err) {
        console.error("Error cargando datos del dashboard:", err);
      }
    };

    loadCounts();

    // Frase aleatoria
    const randomIndex = Math.floor(Math.random() * phrasesList.length);
    setPhrase(phrasesList[randomIndex]);
  }, [token, username]);

  return (
    <div className="dashboard-container">

      <audio autoPlay loop>
        <source src="/music.mp3" type="audio/mpeg"/>
      </audio>

      <Sidebar/>

      <div className="content-area">

        {/* Contador de días juntos */}
        <div className="card mb-4 shadow text-center">
          <h3>💞 Tiempo juntos</h3>
          <h1>{diasJuntos()} días</h1>
        </div>

        {/* Resumen */}
        <div className="summary-cards mb-4">
          <div className="card summary-card">
            <h4>📸 Fotos</h4>
            <p>{counts.photos}</p>
          </div>
          <div className="card summary-card">
            <h4>🎥 Videos</h4>
            <p>{counts.videos}</p>
          </div>
          <div className="card summary-card">
            <h4>📝 Notas</h4>
            <p>{counts.notes}</p>
          </div>
          <div className="card summary-card">
            <h4>💌 Cartas</h4>
            <p>{counts.letters}</p>
          </div>
        </div>

        {/* Frase del día */}
        <div className="card mb-4 shadow text-center phrase-card">
          <h4>✨ Frase del día</h4>
          <blockquote>{phrase}</blockquote>
        </div>

        {/* Rutas internas */}
        <Routes>
          <Route path="fotos" element={<Fotos />} />
          <Route path="videos" element={<Videos />} />
          <Route path="notas" element={<Notas />} />
          <Route path="cartas" element={<Cartas />} />
        </Routes>
      </div>

      <style>{`
        .dashboard-container {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        @media(min-width: 992px) {
          .dashboard-container {
            flex-direction: row;
          }
        }

        .content-area {
          padding: 20px;
          flex-grow: 1;
          background: #fff;
        }

        .summary-cards {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }

        .summary-card {
          flex: 1;
          padding: 15px;
          background: #fff4f8;
          border-radius: 12px;
          text-align: center;
          box-shadow: 0 6px 15px rgba(0,0,0,0.1);
          transition: transform 0.2s;
        }
        .summary-card:hover { transform: translateY(-5px); }

        .phrase-card {
          background-color: #e3f2fd;
          padding: 15px;
          border-radius: 12px;
          font-style: italic;
        }
      `}</style>
    </div>
  );
}
