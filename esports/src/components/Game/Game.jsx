export default function GamerCard({ card }) {
  return (
    <div className="gamer-card">
      <img
        src={card.avatar || "https://via.placeholder.com/100"}
        alt={card.name}
      />

      <h3>{card.name}</h3>

      <p>🎮 {card.game}</p>
      <p>🏆 {card.rank}</p>
      <p>⭐ {card.score}</p>
    </div>
  );
}