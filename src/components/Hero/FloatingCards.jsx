function FloatingCards() {
  const cards = [
    {
      title: "⚛ React",
      link: "https://react.dev",
      className: "card1",
    },
    {
      title: "⚡ Node.js",
      link: "https://nodejs.org",
      className: "card2",
    },
    {
      title: "🍃 MongoDB",
      link: "https://www.mongodb.com",
      className: "card3",
    },
    {
      title: "🐍 Python",
      link: "https://www.python.org",
      className: "card4",
    },
    {
      title: "🤖 AI",
      link: "https://openai.com",
      className: "card5",
    },
    {
      title: "💻 Full Stack",
      link: "#skills",
      className: "card6",
    },
  ];

  return (
    <>
      {cards.map((card, index) => (
        <a
          key={index}
          href={card.link}
          target={card.link.startsWith("http") ? "_blank" : "_self"}
          rel="noopener noreferrer"
          className={`tech-card ${card.className}`}
        >
          {card.title}
        </a>
      ))}
    </>
  );
}

export default FloatingCards;