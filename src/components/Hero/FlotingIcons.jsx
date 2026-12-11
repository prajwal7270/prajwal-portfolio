function FlotingCards() {
  const cards = [
    { title: "⚛ React", className: "card1" },
    { title: "⚡ Node.js", className: "card2" },
    { title: "🍃 MongoDB", className: "card3" },
    { title: "🐍 Python", className: "card4" },
    { title: "🤖 AI Apps", className: "card5" },
    { title: "💻 Full Stack", className: "card6" },
  ];

  return (
    <>
      {cards.map((card, index) => (
        <div key={index} className={`tech-card ${card.className}`}>
          {card.title}
        </div>
      ))}
    </>
  );
}

export default FloatingCards;