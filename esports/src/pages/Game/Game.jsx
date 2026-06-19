import { useEffect, useState } from "react";
import axios from "axios";
import GamerCard from "../components/GamerCard";

export default function GamerCards() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    axios
      .get("http://api.indiesports.com/api/gamercards")
      .then((res) => setCards(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="cards-container">
      {cards.map((card) => (
        <GamerCard key={card._id} card={card} />
      ))}
    </div>
  );
}