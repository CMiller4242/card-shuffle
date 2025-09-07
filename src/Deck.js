import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Deck.css";

const API_BASE_URL = "https://deckofcardsapi.com/api/deck";

function Deck() {
  const [deck, setDeck] = useState(null);
  const [cards, setCards] = useState([]);

  useEffect(() => {
    async function fetchDeck() {
      let response = await axios.get(`${API_BASE_URL}/new/shuffle/`);
      setDeck(response.data);
    }
    fetchDeck();
  }, []);

  async function drawCard() {
    if (!deck) return;
    try {
      let response = await axios.get(`${API_BASE_URL}/${deck.deck_id}/draw/?count=1`);
      if (response.data.remaining === 0) {
        alert("Error: no cards remaining!");
        return;
      }
      
      setCards((prevCards) => [
        ...prevCards,
        { ...response.data.cards[0], position: prevCards.length }
      ]);
    } catch (error) {
      console.error("Error drawing card", error);
    }
  }

  async function shuffleDeck() {
    if (!deck) return;
    await axios.get(`${API_BASE_URL}/${deck.deck_id}/shuffle/`);
    setCards([]);
  }

  return (
    <div className="deck" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <button onClick={drawCard}>Draw Card</button>
      <button onClick={shuffleDeck} disabled={!deck}>Shuffle Deck</button>
      <div className="card-container" style={{ position: "relative", marginTop: "40px", height: "300px", width: "300px" }}>
        {cards.map((card, index) => {
          const angle = (index * 20) % 360;
          const radius = Math.min(80, index * 3);
          let transformStyle = `translate(${Math.cos(angle) * radius}px, ${Math.sin(angle) * radius}px) rotate(${angle}deg)`;
          
          return (
            <img
              key={card.code}
              src={card.image}
              alt={card.suit}
              style={{
                transform: `translate(-50%, -50%) ${transformStyle}`,
                position: "absolute",
                left: "50%",
                top: "50%",
                transformOrigin: "center center",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Deck;
