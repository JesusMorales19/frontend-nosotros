export default function Stats() {
  const start = new Date("2022-11-31");
  const now = new Date();
  const days = Math.floor((now - start) / (1000 * 60 * 60 * 24));

  return (
    <div className="romantic-card">
      <h2>💖 Nuestro Tiempo</h2>
      <h1>{days} días juntos</h1>
      <p>Recuerdos guardados, cartas y momentos especiales ✨</p>
    </div>
  );
}