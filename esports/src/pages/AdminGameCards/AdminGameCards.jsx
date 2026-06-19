import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminGameCards() {
  const [cards, setCards] = useState([]);
  const [form, setForm] = useState({
    name: "",
    game: "",
    rank: "",
    score: "",
    avatar: "",
  });

  const API = "http://localhost:5000/api/game";

  // FETCH
  const fetchCards = () => {
    axios.get(API).then((res) => setCards(res.data));
  };

  useEffect(() => {
    fetchCards();
  }, []);

  // CREATE
  const addCard = () => {
    axios.post(API, form).then(() => {
      fetchCards();
      setForm({ name: "", game: "", rank: "", score: "", avatar: "" });
    });
  };

  // DELETE
  const deleteCard = (id) => {
    axios.delete(`${API}/${id}`).then(() => fetchCards());
  };

  // UPDATE (simple quick update rank example)
  const updateCard = (id) => {
    const newRank = prompt("Enter new rank:");
    if (!newRank) return;

    axios
      .put(`${API}/${id}`, { rank: newRank })
      .then(() => fetchCards());
  };

  return (
    <div className="container">
      <h1>🎮 Admin Gamer Panel</h1>

      {/* CREATE FORM */}
      <div className="form">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Game"
          value={form.game}
          onChange={(e) => setForm({ ...form, game: e.target.value })}
        />
        <input
          placeholder="Rank"
          value={form.rank}
          onChange={(e) => setForm({ ...form, rank: e.target.value })}
        />
        <input
          placeholder="Score"
          value={form.score}
          onChange={(e) => setForm({ ...form, score: e.target.value })}
        />
        <input
          placeholder="Avatar URL"
          value={form.avatar}
          onChange={(e) => setForm({ ...form, avatar: e.target.value })}
        />

        <button onClick={addCard}>Add Gamer Card</button>
      </div>

      {/* LIST */}
      <div className="cards-container">
        {cards.map((c) => (
          <div className="gamer-card" key={c._id}>
            <img src={c.avatar} alt={c.name} />

            <h3>{c.name}</h3>
            <p>{c.game}</p>
            <p>{c.rank}</p>
            <p>{c.score}</p>

            <button onClick={() => updateCard(c._id)}>Edit</button>
            <button onClick={() => deleteCard(c._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}